from datetime import datetime, timezone
from jose import JWTError, jwt
from bson import ObjectId
from fastapi import APIRouter, Depends, HTTPException
from app.core.config import settings
from app.core.database import db
from app.core.deps import get_current_user
from app.core.rate_limit import rate_limit
from app.core.security import create_access_token, create_reset_token, hash_password, verify_password
from app.schemas.auth import (
    AuthResponse,
    ForgotPasswordRequest,
    LoginRequest,
    RegisterRequest,
    ResetPasswordRequest,
    UpdateProfileRequest,
    UserOut,
)


router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/register", response_model=AuthResponse, dependencies=[Depends(rate_limit(10, 60))])
async def register(payload: RegisterRequest):
    existing = await db.users.find_one({"email": payload.email.lower()})
    if existing:
        raise HTTPException(status_code=400, detail="Email already registered")

    now = datetime.now(timezone.utc)
    user_doc = {
        "name": payload.name,
        "email": payload.email.lower(),
        "password_hash": hash_password(payload.password),
        "language": "en",
        "created_at": now,
        "updated_at": now,
    }
    result = await db.users.insert_one(user_doc)
    user_doc["_id"] = result.inserted_id
    token = create_access_token(str(result.inserted_id))
    user = UserOut(id=str(user_doc["_id"]), name=user_doc["name"], email=user_doc["email"], language="en", created_at=now)
    return AuthResponse(access_token=token, user=user)


@router.post("/login", response_model=AuthResponse, dependencies=[Depends(rate_limit(10, 60))])
async def login(payload: LoginRequest):
    user = await db.users.find_one({"email": payload.email.lower()})
    if not user or not verify_password(payload.password, user["password_hash"]):
        raise HTTPException(status_code=401, detail="Invalid credentials")
    token = create_access_token(str(user["_id"]))
    user_out = UserOut(id=str(user["_id"]), name=user["name"], email=user["email"], language=user.get("language", "en"), created_at=user["created_at"])
    return AuthResponse(access_token=token, user=user_out)


@router.post("/forgot-password", dependencies=[Depends(rate_limit(5, 300))])
async def forgot_password(payload: ForgotPasswordRequest):
    user = await db.users.find_one({"email": payload.email.lower()})
    if user:
        token = create_reset_token(payload.email.lower())
        await db.users.update_one({"_id": user["_id"]}, {"$set": {"reset_token": token, "reset_token_created_at": datetime.now(timezone.utc)}})
        return {"message": "Password reset token generated", "dev_reset_token": token if settings.debug else None}
    return {"message": "If the email exists, a reset link has been sent."}


@router.post("/reset-password")
async def reset_password(payload: ResetPasswordRequest):
    try:
        decoded = jwt.decode(payload.token, settings.secret_key, algorithms=[settings.algorithm])
        if decoded.get("type") != "password_reset":
            raise HTTPException(status_code=400, detail="Invalid token type")
        email = decoded.get("sub")
    except JWTError as exc:
        raise HTTPException(status_code=400, detail="Invalid or expired reset token") from exc

    user = await db.users.find_one({"email": email, "reset_token": payload.token})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid reset token")

    await db.users.update_one(
        {"_id": user["_id"]},
        {"$set": {"password_hash": hash_password(payload.new_password), "updated_at": datetime.now(timezone.utc)}, "$unset": {"reset_token": "", "reset_token_created_at": ""}},
    )
    return {"message": "Password reset successful"}


@router.get("/me", response_model=UserOut)
async def me(current_user=Depends(get_current_user)):
    return UserOut(
        id=current_user["id"],
        name=current_user["name"],
        email=current_user["email"],
        language=current_user.get("language", "en"),
        created_at=current_user["created_at"],
    )


@router.put("/profile", response_model=UserOut)
async def update_profile(payload: UpdateProfileRequest, current_user=Depends(get_current_user)):
    updates = {}
    if payload.name:
        updates["name"] = payload.name
    if payload.language:
        updates["language"] = payload.language
    if updates:
        updates["updated_at"] = datetime.now(timezone.utc)
        await db.users.update_one({"_id": ObjectId(current_user["id"])}, {"$set": updates})
        current_user.update(updates)
    return UserOut(
        id=current_user["id"],
        name=current_user["name"],
        email=current_user["email"],
        language=current_user.get("language", "en"),
        created_at=current_user["created_at"],
    )

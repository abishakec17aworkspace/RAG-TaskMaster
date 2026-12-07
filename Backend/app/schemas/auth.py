
from pydantic import BaseModel, EmailStr, Field


class SignupRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class SignupResponse(BaseModel):
    message: str
    user: dict
    requires_email_confirmation: bool
    access_token: str | None = None
    refresh_token: str | None = None


class LoginRequest(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8, max_length=128)


class LoginResponse(BaseModel):
    message: str
    user: dict
    access_token: str
    refresh_token: str


class RefreshRequest(BaseModel):
    refresh_token: str


class RefreshResponse(BaseModel):
    message: str
    access_token: str
    refresh_token: str


class LogoutRequest(BaseModel):
    access_token: str
    refresh_token: str


class LogoutResponse(BaseModel):
    message: str
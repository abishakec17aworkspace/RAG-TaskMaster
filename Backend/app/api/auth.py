
from fastapi import APIRouter, HTTPException, status
from fastapi import Depends
from app.core.security import get_current_user
from app.schemas.auth import RefreshRequest, RefreshResponse
from app.schemas.auth import LogoutRequest, LogoutResponse


from app.core.supabase import get_supabase_client
from app.schemas.auth import (
    SignupRequest,
    SignupResponse,
    LoginRequest,
    LoginResponse
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

supabase=get_supabase_client()

# SIGNUP API
@router.post(
    "/signup",
    response_model=SignupResponse,
    status_code=status.HTTP_201_CREATED
)
def signup(data: SignupRequest):

    try:
        response = supabase.auth.sign_up({
            "email": data.email,
            "password": data.password
        })

        if response.user is None:
            raise HTTPException(
                status_code=400,
                detail="Signup failed"
            )

        session = response.session

        return {
            "message": "Registration successful",
            "user": {
                "id": response.user.id,
                "email": response.user.email
            },
            "requires_email_confirmation": session is None,
            "access_token": session.access_token if session else None,
            "refresh_token": session.refresh_token if session else None
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Signup error:", error)
        raise HTTPException(
            status_code=400,
            detail="Signup failed. Check your credentials or Supabase configuration."
        )


# LOGIN API
@router.post(
    "/login",
    response_model=LoginResponse
)
def login(data: LoginRequest):

    try:
        response = supabase.auth.sign_in_with_password({
            "email": data.email,
            "password": data.password
        })

        if response.user is None or response.session is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid login credentials"
            )

        return {
            "message": "Login successful",
            "user": {
                "id": response.user.id,
                "email": response.user.email
            },
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Login error:", error)
        raise HTTPException(
            status_code=401,
            detail="Login failed. Check your credentials or email confirmation."
        )



@router.get("/me")
def get_my_profile(current_user=Depends(get_current_user)):
    return {
        "message": "Authenticated successfully",
        "user": {
            "id": current_user.id,
            "email": current_user.email
        }
    }


@router.post("/refresh", response_model=RefreshResponse)
def refresh_access_token(data: RefreshRequest):

    try:
        supabase = get_supabase_client()

        response = supabase.auth.refresh_session(
            data.refresh_token
        )

        if response.session is None:
            raise HTTPException(
                status_code=401,
                detail="Invalid or expired refresh token"
            )

        return {
            "message": "Token refreshed successfully",
            "access_token": response.session.access_token,
            "refresh_token": response.session.refresh_token
        }

    except HTTPException:
        raise

    except Exception as error:
        print("Refresh token error:", error)

        raise HTTPException(
            status_code=401,
            detail="Unable to refresh session"
        )


@router.post("/logout", response_model=LogoutResponse)
def logout(data: LogoutRequest):

    try:
        supabase = get_supabase_client()

        # Set the current user's session
        supabase.auth.set_session(
            data.access_token,
            data.refresh_token
        )

        # Sign out the current session
        supabase.auth.sign_out()

        return {
            "message": "Logout successful"
        }

    except Exception as error:
        print("Logout error:", error)

        raise HTTPException(
            status_code=401,
            detail="Unable to logout. Invalid session."
        )    

from fastapi import Depends, HTTPException
from fastapi.security import HTTPBearer, HTTPAuthorizationCredentials

from app.core.supabase import get_supabase_client

security = HTTPBearer(auto_error=False)


def get_current_user(
    credentials: HTTPAuthorizationCredentials = Depends(security)
):
    # Check whether Authorization header exists
    if credentials is None:
        raise HTTPException(
            status_code=401,
            detail="Authorization token is missing"
        )

    token = credentials.credentials

    try:
        supabase = get_supabase_client()

        # Verify access token with Supabase
        response = supabase.auth.get_user(token)

        if response.user is None:
            raise HTTPException(
                status_code=401,
                detail="Supabase returned no authenticated user"
            )

        return response.user

    except HTTPException:
        raise

    except Exception as error:
        print("SUPABASE TOKEN VERIFICATION ERROR:", repr(error))

        raise HTTPException(
            status_code=401,
            detail="Supabase access token verification failed"
        )

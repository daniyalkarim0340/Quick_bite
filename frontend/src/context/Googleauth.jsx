import React, { useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { USEAUTH } from "../hooks/USEAUTH.JS";
import Loading from "../Components/UI/Loading";
import { authApi } from "../api/authapi";

const Googleauth = () => {
  const navigate = useNavigate();
  const [searchparams] = useSearchParams();
  const { setAccessToken, setUser } = USEAUTH();

  useEffect(() => {
    const token = searchparams.get("accessToken") || searchparams.get("token");
    const error = searchparams.get("error");

    if (!token || error) {
      setAccessToken(null);
      navigate("/login");
      return;
    }

    setAccessToken(token);

    const hydrateUser = async () => {
      try {
        const res = await authApi.refreshToken();
        if (res?.data?.accesstoken) {
          setAccessToken(res.data.accesstoken);
        }
        if (res?.data?.user) {
          setUser(res.data.user);
        }
      } catch {
        setAccessToken(token);
      } finally {
        navigate("/");
      }
    };

    hydrateUser();
  }, [navigate, searchparams, setAccessToken, setUser]);

  return (
    <>
      <Loading />
    </>
  );
};

export default Googleauth;

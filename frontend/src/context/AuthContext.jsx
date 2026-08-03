import {
  createContext,
  useContext,
  useEffect,
  useLayoutEffect,
  useState,
} from "react";
import { api } from "../api/apiinstance";
import { authApi } from "../api/authapi";
const authContext = createContext();

const AUTHPROVIDER = ({ children }) => {
  const [user, setUser] = useState(null);
  const [accesstoken, setAccessToken] = useState(null);
  const isAuthenticated = accesstoken ? true : false;
  const [loading, setLoading] = useState(true);

  //request interceptor to add token to headers
  //we us{e uselayout effet because it runs before the componnenet is rendered
  //and we can set the token before any request is made
  useLayoutEffect(() => {
    const reqinterceptor = api.interceptors.request.use(
      (reqobj) => {
        if (accesstoken) {
          reqobj.headers.Authorization = `Bearer ${accesstoken}`;
        }
        return reqobj;
      },
      (err) => {
        return Promise.reject(err);
      },
    );

    //cleanup function
    return () => {
      api.interceptors.request.eject(reqinterceptor);
    };
  }, [accesstoken]);

  //response interceptor
  useLayoutEffect(() => {
    const resinterceptor = api.interceptors.response.use(
      (resobj) => {
        return resobj;
      },

      async (err) => {
        const failedreq = err.config;

        // if already retried once OR the failing req is the refresh endpoint itself → stop, clear auth
        if (
          failedreq?._retry ||
          failedreq?.url?.includes("/auth/refreshtoken")
        ) {
          setAccessToken(null);
          setUser(null);
          return Promise.reject(err);
        }

        if (err.response?.status === 401 || err.response?.status === 403) {
          failedreq._retry = true; // set the flag ON the config obj so it persists in the retry
          try {
            const res = await authApi.refreshToken();
            failedreq.headers.Authorization = `Bearer ${res.data.accesstoken}`;
            setAccessToken(res.data.accesstoken);
            setUser(res.data.user);
            return api(failedreq); // replay original request with the new token
          } catch (error) {
            setAccessToken(null);
            setUser(null);
            return Promise.reject(error);
          }
        }

        return Promise.reject(err); // pass all other errors through
      },
    );

    //cleanup function
    return () => {
      api.interceptors.response.eject(resinterceptor);
    };
  }, []);

  //now we have to check if the user is authenticated or not when the component mounts
  useEffect(() => {
    const resotesession = async () => {
      try {
        const res = await authApi.refreshToken();
        setAccessToken(res.data.accesstoken);

        setUser(res.data.user);
      } catch {
        setAccessToken(null);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    
    resotesession();
  }, []);

  return (
    <authContext.Provider
      value={{
        user,
        setUser,
        accesstoken,
        setAccessToken,
        isAuthenticated,
        loading,
        setLoading,
      }}
    >
      {children}
    </authContext.Provider>
  );
};
const useAuth = () => useContext(authContext);

export { AUTHPROVIDER, authContext, useAuth };

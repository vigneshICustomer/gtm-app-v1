import React, { useEffect, useState } from "react";
import { useRecoilState, useRecoilValue, useSetRecoilState } from "recoil";
import './AutoDiscover.css'
import logo from "../../assets/images/logoWOname.png";
import { jwtDecode } from "jwt-decode";
import { Button } from "antd";
import AutoDiscoverInitial from "../../components/AutoDiscoverComponents/AutoDiscoverInitial";
import DefineICP_AD from "../../components/AutoDiscoverComponents/DefineICP_AD";
import { loginToken } from "../../store/atoms/AuthUserAtoms";


const AutoDiscover = () => {
  const jwtToken = useRecoilValue(loginToken)
  const userinformation = jwtDecode(jwtToken)

  return (
    <div className="auto-discover-container">
        { false ? <AutoDiscoverInitial /> : <DefineICP_AD /> }
    </div>
  )
};

export default AutoDiscover;

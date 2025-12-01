import React from "react";
import { transferdata } from "../redux/slices/dataTransferSlice";
import { useDispatch } from "react-redux";

export default function Comp12(props) {
    let dispatch = useDispatch();
    function myfunction() {
        dispatch(transferdata("watch"));
        
    }
    return <div>{props.p2}
        <button onClick={myfunction}></button>
    </div>;
}

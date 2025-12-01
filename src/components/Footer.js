import React from "react";
import { useSelector } from "react-redux";

export default function Footer() {
  const brandName = useSelector((state) => state.datatransfer.brand);
  return (
    <>
      <style>{`
        .footer {
          width: 100%;
          text-align: center;
          padding: 15px 0;
          background: linear-gradient(135deg, #2b1055, #7597de);
          color: #fff;
          font-size: 14px;
          letter-spacing: 0.5px;
          position: fixed;
          bottom: 0;
          left: 0;
          box-shadow: 0 -2px 8px rgba(0, 0, 0, 0.3);
          font-family: "Poppins", sans-serif;
        }

        .footer:hover {
          box-shadow: 0 -4px 15px rgba(255, 255, 255, 0.4);
        }
      `}</style>

      <footer className="footer">
        <p>
          ©react-shruti : All rights reserved.
          {brandName}
        </p>
      </footer>
    </>
  );
}

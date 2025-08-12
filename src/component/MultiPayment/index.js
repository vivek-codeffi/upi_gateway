import { useEffect, useState } from "react";
import "./index.css";
import { useLocation, useSearchParams } from "react-router-dom";
import axios from "axios";
import { Spinner } from "react-bootstrap";


const MultiPayment = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
      payNow();
    }, [searchParams]);

  
   
  const payNow = async () => {
    const data = {
      name: searchParams.get("name"),
      mobileNumber: searchParams.get("mobileno"),
      amount: searchParams.get("amount"),
      merchantkey: process.env.REACT_APP_PHONEPE_MKEYS,
      merchantid: process.env.REACT_APP_PHONEPE_MIDS,
      domainname: searchParams.get("domainname"),
      noderedirectUrl: process.env.REACT_APP_PHONEPE_NODE_URL,

    };

    console.log("check data console, ", data)
    try {
      setLoading(true);
      const res = await axios.post(
        `${process.env.REACT_APP_PHONEPE_NODE_URL}/api/phonepay/create-order`,
        data
      );

      if (res.data?.data?.instrumentResponse?.redirectInfo?.url) {
        window.open(res.data.data.instrumentResponse.redirectInfo.url, "_self");
      }
    } catch (error) {
      console.error("Error in payment:", error);
    } finally {
      setTimeout(() => {
        setLoading(false);
        
          setTimeout(() => {
          window.location.href = (`https://${searchParams.get("domainname")}/cart?paymentstatus=fail&name=${searchParams.get("name")}&mobileno=${searchParams.get("mobileno")}&amount=${searchParams.get("amount")}&domainname=${searchParams.get("domainname")}`);
        }, 100);
        
      }, 2000);

    }
  };

  return (
    <>
      {loading && (
        <div
          style={{
            width: "100%",
            height: "100vh",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flexDirection: "column",
          }}
        >
          <Spinner />
          <div>Please wait</div>
        </div>
      )}

    </>
  );
};


export default MultiPayment;

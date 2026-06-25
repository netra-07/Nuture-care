"use client";
import { apiClient } from "@/lib/axios-client";
import { ErrorHandler } from "@/lib/error-handler";
import { Loader2Icon } from "lucide-react";
import React, { useEffect, useState } from "react";
import AppointmentList from "../admin/appointment-card";

const ListHolder = () => {
  const [childId, setChildId] = useState("");

  useEffect(() => {
    const getChildId = async () => {
      try {
        const repsonse = await apiClient.get("/parent/get-childid");
        console.log(repsonse.data.response.data.childId);

        setChildId(repsonse.data.response.data.childId);
      } catch (error) {
        ErrorHandler(error);
      }
    };

    getChildId();
  }, []);

  if (childId === "") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <Loader2Icon className="animate-spin size-20" />
      </div>
    );
  }
  return <AppointmentList childId={childId} forCase="parent" />;
};

export default ListHolder;

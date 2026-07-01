"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import { useSession, authClient } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function EnrollmentButton({ course }) {
  const { data: session } = useSession();
  const router = useRouter();

  const handleEnroll = async () => {
    const { data: jwtData } = await authClient.token();
    const token = jwtData?.token;
    if (!token) {
      toast.error("Authentication failed");
      return;
    }
    const updatedData = {
      userId: session?.user?.id,
      userName: session?.user?.name,
      userEmail: session?.user?.email,
      courseTitle: course?.title,
      thumbnail: course?.thumbnail,
    };

    const res = await fetch(
      `${process.env.NEXT_PUBLIC_API_URL}/enrollments/${course?._id}`,
      {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(updatedData),
      },
    );
    const enrolledData = await res.json();
    if (!enrolledData) {
      toast.error("Something went wrong in EnrolledData");
      return;
    }
    router.push("/dashboard");
  };
  return (
    <Button
      color="primary"
      size="lg"
      className="w-full font-bold shadow-lg mt-4"
      onPress={handleEnroll}
    >
      Enroll Now
    </Button>
  );
}

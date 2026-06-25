import type { AxiosError } from "axios";
// import { toast } from "react-toastify";
import { toast } from "sonner";

export const ErrorHandler = (error: AxiosError | any) => {
  if (error.response && error.response.data) {
    // Display server error message
    console.log(error.response.data);

    toast(
      error.response.data.message || "An error occurred. Please try again.",
      { position: "top-center" },
    );
  } else if (error.code == "ECONNABORTED") {
    toast("Request timed out ! please try again ", { position: "top-center" });
  } else {
    // Fallback to generic error message if no response data
    toast(error.message || "An unexpected error occurred.", {
      position: "top-center",
    });
  }
  console.log(error);
};

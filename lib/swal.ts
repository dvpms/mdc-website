"use client";

import Swal, { type SweetAlertIcon, type SweetAlertResult } from "sweetalert2";

interface SolidAlertOptions {
  title: string;
  text?: string;
  html?: string;
  icon?: SweetAlertIcon;
  confirmButtonText?: string;
  cancelButtonText?: string;
  showCancelButton?: boolean;
}

export function fireSolidAlert({
  title,
  text,
  html,
  icon = "success",
  confirmButtonText = "Tutup",
  cancelButtonText,
  showCancelButton = false,
}: SolidAlertOptions): Promise<SweetAlertResult> {
  return Swal.fire({
    title,
    text,
    html,
    icon,
    iconColor: "#0a0a0a",
    buttonsStyling: false,
    confirmButtonText,
    cancelButtonText,
    showCancelButton,
    showClass: {
      popup: "mdc-swal-show",
    },
    hideClass: {
      popup: "mdc-swal-hide",
    },
    customClass: {
      container: "mdc-swal-backdrop",
      popup: "mdc-swal-popup",
      title: "mdc-swal-title",
      htmlContainer: "mdc-swal-html",
      actions: "mdc-swal-actions",
      confirmButton: "mdc-swal-confirm",
      cancelButton: "mdc-swal-cancel",
    },
  });
}

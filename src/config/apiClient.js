import BASE_API from "./api";

export default async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("student_token");
    const studentId = localStorage.getItem("student_id");

    const headers = {
        "Content-Type": "application/json",
        ...(token && { Authorization: `Bearer ${token}` }),
        ...(studentId && { "Student-Id": studentId }),
        ...(options.headers || {})
    };

    const response = await fetch(BASE_API + endpoint, {
        ...options,
        headers
    });

    if (response.status === 401) {
        localStorage.removeItem("student_token");
        localStorage.removeItem("student_id");
        localStorage.removeItem("student");
        localStorage.removeItem("student_code");
        if (typeof window !== "undefined" && window.location.pathname !== "/") {
            window.location.replace("/");
        }
    }

    return response;
}
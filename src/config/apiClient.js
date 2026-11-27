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

    return fetch(BASE_API + endpoint, {
        ...options,
        headers
    });
}
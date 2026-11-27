<template>
<div class="fees-page">
    <!-- ================ Student Card ================= -->
    <div class="student-card">
        <div class="student-left">
            <img :src="student.photo || defaultAvatar" class="student-photo">
        </div>
        <div class="student-right">
            <h2>{{ student.name }}</h2>
            <div class="student-info">
                <div class="info-item">
                    <i class="bi bi-mortarboard"></i>
                    <span>{{ student.grade }} - Section {{ student.section }}</span>
                </div>
                <div class="info-item">
                    <i class="bi bi-person-vcard"></i>
                    <span>Roll No - {{ student.roll_no }}</span>
                </div>
                <div class="info-item">
                    <i class="bi bi-calendar3"></i>
                    <span>{{ student.academic_year }}</span>
                </div>
            </div>
        </div>
    </div>
    <!-- ================= Summary Cards ================= -->
    <div class="summary-grid">
        <div class="summary-card blue">
            <div class="summary-icon">
                <i class="bi bi-wallet2"></i>
            </div>
            <div>
                <small>Total Fee</small>
                <h3>₹{{ totalFee.toLocaleString() }}</h3>
            </div>
        </div>
        <div class="summary-card green">
            <div class="summary-icon">
                <i class="bi bi-check-circle"></i>
            </div>
            <div>
                <small>Paid Amount</small>
                <h3>₹{{ totalPaid.toLocaleString() }}</h3>
            </div>
        </div>
        <div class="summary-card orange">
            <div class="summary-icon">
                <i class="bi bi-hourglass-split"></i>
            </div>
            <div>
                <small>Pending Amount</small>
                <h3>₹{{ totalPending.toLocaleString() }}</h3>
            </div>
        </div>
        <div
    v-if="discount > 0"
    class="summary-card purple"
>
            <div class="summary-icon">
                <i class="bi bi-calendar-event"></i>
            </div>
            <div>
                <div>
        <h4>Student Discount</h4>
        <p>
            ₹{{ discount.toLocaleString() }}
        </p>
    </div>
            </div>
        </div>
    </div>
    <!-- ================ Two Column Layout ================= -->
    <div class="content-grid">
        <!-- ================= Fee Breakdown ================= -->
<div class="fee-breakdown-card">
    <div class="card-header">
        <div class="title">
            <i class="bi bi-file-earmark-text"></i>
            <h3>Fee Breakdown</h3>
        </div>
    </div>
    <div class="table-responsive">
        <table class="custom-table">
            <thead>
                <tr>
                    <th>Fee Type</th>
                    <th>Amount</th>
                    <th>Paid</th>
                    <th>Pending</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
    <tr
        v-for="fee in feeBreakdown"
        :key="fee.title"
    >
        <td>
            <div class="fee-title">
                <i
                    class="bi"
                    :class="{
                        'bi-wallet2': fee.title === 'Tuition Fee',
                        'bi-book': fee.title === 'Book Fee',
                        'bi-bus-front': fee.title === 'Transport Fee'
                    }"
                ></i>

                <span>{{ fee.title }}</span>
            </div>
        </td>
        <td>₹{{ Number(fee.amount).toLocaleString() }}</td>
        <td class="table-green"> ₹{{ Number(fee.paid).toLocaleString() }}</td>
        <td class="table-orange">₹{{ Number(fee.pending).toLocaleString() }}</td>
        <td>
            <span class="status" :class="fee.status.toLowerCase()">{{ fee.status }}
            </span>
        </td>
    </tr>
</tbody>
        </table>
        <div class="discount-card" v-if="discount > 0">
</div>
    </div>
</div>
<!-- ================= Payment History ================= -->
<div class="payment-history-card">
    <div class="card-header">
        <div class="title">
            <i class="bi bi-receipt"></i>
            <h3>Payment History</h3>
        </div>
    </div>
    <div class="table-responsive">
        <table class="custom-table">
            <thead>
                <tr>
                    <th>Date</th>
                    <!-- <th>Receipt No.</th> -->
                    <th>Amount</th>
                    <th>Payment Mode</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="payment in paymentHistory" :key="payment.receipt">
                    <td>{{ payment.date }}</td>
                    <!-- <td>{{ payment.receipt }}</td> -->
                    <td>₹{{ payment.amount.toLocaleString() }}</td>
                    <td>{{ payment.payment_mode }}</td>
                    <td>
                        <span class="status success">{{ payment.status }}</span>
                    </td>
                </tr>
            </tbody>
        </table>
    </div>
</div>
    </div>
    <!-- ================ Bottom Card ================= -->
    <div class="bottom-card">
        <div class="bottom-left">
            <div class="bottom-box">
                <div class="bottom-icon paid">
                    <i class="bi bi-cash-stack"></i>
                </div>
                <div>
                    <small>Total Paid</small>
                    <h3>₹{{ totalPaid.toLocaleString() }}</h3>
                </div>
            </div>
            <div class="divider"></div>
            <div class="bottom-box">
                <div class="bottom-icon pending">
                    <i class="bi bi-wallet"></i>
                </div>
                <div>
                    <small>Total Pending</small>
                    <h3>₹{{ totalPending.toLocaleString() }}</h3>
                </div>
            </div>
        </div>
        <div class="bottom-buttons">
            <button class="download-btn"><i class="bi bi-download"></i>Download Receipt
            </button>
            <button class="pay-btn">Pay Now<i class="bi bi-arrow-right"></i></button>
        </div>
    </div>
</div>
</template>
<script setup>
import { ref, onMounted } from "vue";
import apiFetch from "@/config/apiClient";
const defaultAvatar =
"https://cdn-icons-png.flaticon.com/512/3135/3135715.png";
const student = ref({});
const totalFee = ref(0);
const totalPaid = ref(0);
const totalPending = ref(0);
const nextDueDate = ref("");
const feeBreakdown = ref([]);
const paymentHistory = ref([]);
const loading = ref(false);
const annualFee = ref(0);
const bookFee = ref(0);
const transportFee = ref(0);
const discount = ref(0);
const discountAssignedBy = ref("");
const discountReason = ref("");
const loadFees = async () => {
    loading.value = true;
    try {
        const response = await apiFetch("fees/get_fees.php", {
            method: "GET"});
        const result = await response.json();
        if (!result.success) {
            alert(result.message);
            return;
        }
        student.value = result.student || {};
        annualFee.value = Number(result.summary?.annual_fee || 0);
        bookFee.value = Number(result.summary?.book_fee || 0);
        transportFee.value = Number(result.summary?.transport_fee || 0);
        discount.value = Number(result.summary?.discount || 0);
        discountAssignedBy.value =
            result.summary?.discount_assigned_by || "";
        discountReason.value =
            result.summary?.discount_reason || "";
        totalFee.value =
            Number(result.summary?.total_fee || 0);
        totalPaid.value =
            Number(result.summary?.paid || 0);
        totalPending.value =
            Number(result.summary?.pending || 0);
        nextDueDate.value =
            result.summary?.next_due_date || "";
        feeBreakdown.value = Array.isArray(result.breakdown)
            ? result.breakdown
            : [];
        paymentHistory.value = Array.isArray(result.payments)
            ? result.payments
            : [];
        // console.log("Student :", student.value);// console.log("Breakdown :",feeBreakdown.value);// console.log("Payments :", paymentHistory.value);
    } catch (err) {
        console.error("Load Fees Error:", err);
        student.value = {};
        feeBreakdown.value = [];
        paymentHistory.value = [];
    } finally {
        loading.value = false;
    }
};
onMounted(() => {
    loadFees();
});
</script>
<style>
*{
    margin:0;
    padding:0;
    box-sizing:border-box;
    font-family:'Inter',sans-serif;
}
.fees-page{
    width:100%;
    padding:28px;
    background:#F5F7FB;
    min-height:100vh;
}
/* =====================================================
   STUDENT CARD
===================================================== */
.student-card{
    background:#fff;
    border-radius:24px;
    padding:28px;
    display:flex;
    align-items:center;
    gap:24px;
    box-shadow:0 10px 35px rgba(0,0,0,.06);
    margin-bottom:28px;
}
.student-photo{
    width:90px;
    height:90px;
    border-radius:50%;
    object-fit:cover;
    border:5px solid #EDF3FF;
    background:#F4F4F4;
}
.student-right{
    flex:1;
}
.student-right h2{
    font-size:28px;
    font-weight:700;
    color:#1E293B;
    margin-bottom:18px;
}
.student-info{
    display:flex;
    flex-wrap:wrap;
    gap:20px;
}
.info-item{
    display:flex;
    align-items:center;
    gap:10px;
    font-size:14px;
    color:#64748B;
    font-weight:500;
}
.info-item i{
    width:36px;
    height:36px;
    border-radius:10px;
    background:#EEF5FF;
    color:#2563EB;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:16px;
}
/* =====================================================
   SUMMARY GRID
===================================================== */
.summary-grid{
    display:grid;
    grid-template-columns:repeat(4,1fr);
    gap:20px;
    margin-bottom:28px;
}
.summary-card{
    border-radius:22px;
    padding:22px;
    color:#fff;
    display:flex;
    align-items:center;
    gap:18px;
    transition:.30s;
    cursor:pointer;
    box-shadow:0 8px 25px rgba(0,0,0,.08);
}
.summary-card:hover{
    transform:translateY(-6px);
}
.summary-icon{
    width:62px;
    height:62px;
    border-radius:18px;
    background:rgba(255,255,255,.18);
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:28px;
}
.summary-card small{
    display:block;
    font-size:13px;
    opacity:.9;
    margin-bottom:8px;
}
.summary-card h3{
    font-size:28px;
    font-weight:700;
}
.blue{
    background:linear-gradient(135deg,#4F8DFF,#2B5EFF);
}
.green{
    background:linear-gradient(135deg,#31C77B,#16A34A);
}
.orange{
    background:linear-gradient(135deg,#FFB44D,#F59E0B);
}
.purple{
    background:linear-gradient(135deg,#8B5CF6,#6D28D9);
}

/* =====================================================
   CONTENT GRID
===================================================== */
.content-grid{
    display:grid;
    grid-template-columns:1fr 1fr;
    gap:24px;
    margin-bottom:28px;
}
.fee-breakdown-card,
.payment-history-card{
    background:#fff;
    border-radius:24px;
    box-shadow:0 10px 35px rgba(0,0,0,.05);
    overflow:hidden;
}
/* =====================================================
   CARD HEADER
===================================================== */
.card-header{
    display:flex;
    align-items:center;
    justify-content:space-between;
    padding:22px 24px;
    border-bottom:1px solid #EEF2F7;
}
.title{
    display:flex;
    align-items:center;
    gap:12px;
}
.title i{
    width:42px;
    height:42px;
    border-radius:12px;
    background:#EEF5FF;
    color:#2563EB;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:20px;
}
.title h3{
    font-size:20px;
    color:#1E293B;
    font-weight:700;
}
.view-btn{
    border:none;
    background:#EEF4FF;
    color:#2563EB;
    padding:10px 18px;
    border-radius:12px;
    cursor:pointer;
    font-weight:600;
    transition:.25s;
}
.view-btn:hover{
    background:#2563EB;
    color:#fff;
}
/* =====================================================
   TABLE
===================================================== */
.table-responsive{
    overflow-x:auto;
}
.custom-table{
    width:100%;
    border-collapse:collapse;
}
.custom-table thead{
    background:#F8FAFD;
}
.custom-table th{
    padding:16px;
    text-align:left;
    color:#64748B;
    font-size:13px;
    font-weight:700;
    border-bottom:1px solid #EEF2F7;
}
.custom-table td{
    padding:18px 16px;
    font-size:14px;
    color:#334155;
    border-bottom:1px solid #F1F5F9;
}
.custom-table tbody tr{
    transition:.25s;
}
.custom-table tbody tr:hover{
    background:#F8FBFF;
}
.table-green{
    color:#16A34A;
    font-weight:700;
}
.table-orange{
    color:#F59E0B;
    font-weight:700;
}
/* ====================================================
   STATUS
===================================================== */
.status{
    display:inline-flex;
    align-items:center;
    justify-content:center;
    padding:7px 16px;
    border-radius:30px;
    font-size:12px;
    font-weight:700;
}
.status.paid{
    background:#DCFCE7;
    color:#16A34A;
}
.status.partial{
    background:#FEF3C7;
    color:#D97706;
}
.status.pending{
    background:#FEE2E2;
    color:#DC2626;
}
.status.success{
    background:#DCFCE7;
    color:#16A34A;
}
/* =====================================================
   BOTTOM CARD
===================================================== */
.bottom-card{
    margin-top:30px;
    background:#fff;
    border-radius:24px;
    padding:25px;
    display:flex;
    align-items:center;
    justify-content:space-between;
    gap:25px;
    box-shadow:0 10px 30px rgba(0,0,0,.05);
}
.bottom-left{
    display:flex;
    align-items:center;
    gap:35px;
}
.bottom-box{
    display:flex;
    align-items:center;
    gap:18px;
}
.bottom-icon{
    width:60px;
    height:60px;
    border-radius:18px;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:26px;
    color:#fff;
}
.bottom-icon.paid{
    background:#16A34A;
}
.bottom-icon.pending{
    background:#F59E0B;
}
.bottom-box small{
    display:block;
    color:#64748B;
    margin-bottom:5px;
    font-size:13px;
}
.bottom-box h3{
    font-size:28px;
    color:#1E293B;
    font-weight:700;
}
.divider{
    width:1px;
    height:60px;
    background:#E5E7EB;
}
/* =====================================================
   BUTTONS
===================================================== */
.bottom-buttons{
    display:flex;
    gap:15px;
}
.download-btn{
    border:none;
    background:#EEF4FF;
    color:#2563EB;
    padding:15px 26px;
    border-radius:14px;
    font-size:15px;
    font-weight:600;
    cursor:pointer;
    display:flex;
    align-items:center;
    gap:10px;
    transition:.25s;
}
.download-btn:hover{
    background:#2563EB;
    color:#fff;
}
.pay-btn{
    border:none;
    background:linear-gradient(135deg,#2563EB,#4F8DFF);
    color:#fff;
    padding:15px 28px;
    border-radius:14px;
    font-size:15px;
    font-weight:700;
    cursor:pointer;
    display:flex;
    align-items:center;
    gap:12px;
transition:.25s;
}
.pay-btn:hover{
 transform:translateY(-3px);
    box-shadow:0 10px 25px rgba(37,99,235,.35);
}
/* =====================================================
   TABLE SCROLLBAR
===================================================== */
.table-responsive::-webkit-scrollbar{
    height:8px;
}
.table-responsive::-webkit-scrollbar-thumb{
    background:#CBD5E1;
    border-radius:20px;
}
.table-responsive::-webkit-scrollbar-track{
    background:#F1F5F9;
}
/* ====================================================
   HOVER EFFECTS
===================================================== */
.student-card,
.summary-card,
.fee-breakdown-card,
.payment-history-card,
.bottom-card{
    transition:.30s;
}
.student-card:hover,
.fee-breakdown-card:hover,
.payment-history-card:hover,
.bottom-card:hover{

    transform:translateY(-4px);

    box-shadow:0 15px 40px rgba(0,0,0,.08);
}
.info-item{
    transition:.25s;
}
.info-item:hover{
    color:#2563EB;
    transform:translateX(5px);
}
.info-item:hover i{
    background:#2563EB;
    color:#fff;
}
.custom-table tbody tr{
    transition:.25s;
}
.custom-table tbody tr:hover{
    background:#F8FBFF;
}
.status{
    transition:.25s;
}
.status:hover{
    transform:scale(1.08);

}
/* =====================================================
   BUTTON ANIMATION
===================================================== */
.download-btn,
.pay-btn{
    transition:.30s;
}
.download-btn:active,
.pay-btn:active{
    transform:scale(.96);
}
.pay-btn i{
    transition:.25s;
}
.pay-btn:hover i{
    transform:translateX(6px);
}
/* =====================================================
   MOBILE
===================================================== */
@media(max-width:992px){
.summary-grid{
    grid-template-columns:repeat(2,1fr);
}
.content-grid{
    grid-template-columns:1fr;
}
.bottom-card{
    flex-direction:column;
    align-items:flex-start;
}
.bottom-buttons{
    width:100%;
}
.download-btn,
.pay-btn{
    flex:1;
}
}
@media(max-width:768px){
.fees-page{
    padding:15px;
}
.student-card{
    flex-direction:column;
    text-align:center;
    padding:20px;
}
.student-photo{
    width:80px;
    height:80px;
}
.student-right h2{
    font-size:22px;
}
.student-info{
    justify-content:center;
}
.summary-grid{
    grid-template-columns:0.5fr 0.5fr;
}
.summary-card{
    padding:18px;
}
.summary-card h3{
    font-size:24px;
}
.summary-icon{
    width:54px;
    height:54px;
    font-size:24px;
}
.card-header{
    padding:18px;
    flex-wrap:wrap;
    gap:12px;
}
.title h3{
 font-size:18px;
}
.title i{
    width:38px;
    height:38px;
    font-size:18px;
}
.custom-table{
    min-width:600px;
}
.custom-table th,
.custom-table td{
    padding:14px 12px;
    font-size:13px;
}
.bottom-left{
    width:100%;
    flex-direction:column;
    align-items:flex-start;
    gap:18px;
}
.divider{
    display:none;
}
.bottom-box{
    width:100%;
}
.bottom-buttons{
    flex-direction:column;
}
.download-btn,
.pay-btn{
    width:100%;
    justify-content:center;
}
}
@media(max-width:480px){
.student-card{
    border-radius:18px;
}
.summary-grid{
    grid-template-columns:1fr 1fr;
}
.summary-card{
    border-radius:18px;
    padding:16px;
}
.summary-card h3{
    word-break:break-word;
}
.fee-breakdown-card,
.payment-history-card,
.bottom-card{
    border-radius:18px;
}
.student-right h2{
    font-size:20px;
    word-break:break-word;
}
.student-info{
    gap:12px;
}
.summary-card h3{
    font-size:20px;
}
.bottom-box h3{
    font-size:22px;
    word-break:break-word;
}
.bottom-icon{
    width:50px;
    height:50px;
    font-size:22px;
}
.view-btn{
    width:100%;
}
.download-btn,
.pay-btn{
    font-size:14px;
    padding:14px;
}
}
/* =====================================================
   VERY SMALL PHONES (e.g. iPhone SE, 360-390px widths)
===================================================== */
@media(max-width:400px){
.fees-page{
    padding:12px;
}
.student-card{
    padding:16px;
    gap:14px;
}
.student-photo{
    width:70px;
    height:70px;
    border-width:4px;
}
.student-right h2{
    font-size:18px;
    margin-bottom:12px;
}
.info-item{
    font-size:13px;
    gap:8px;
}
.info-item i{
    width:32px;
    height:32px;
    font-size:14px;
}
.summary-card{
    padding:14px;
    gap:8px;
}
.summary-icon{
    width:46px;
    height:46px;
    font-size:20px;
}
.summary-card small{
    font-size:12px;
}
.summary-card h3{
    font-size:18px;
}
.card-header{
    padding:14px;
}
.title i{
    width:34px;
    height:34px;
    font-size:16px;
}
.title h3{
    font-size:18px;
}
.custom-table th,
.custom-table td{
    padding:10px 8px;
    font-size:12px;
}
.fee-title{
    gap:8px;
}
.fee-title i{
    width:32px;
    height:32px;
    font-size:15px;
}
.status{
    padding:5px 10px;
    font-size:11px;
}
.bottom-card{
    padding:18px;
}
.bottom-icon{
    width:44px;
    height:44px;
    font-size:19px;
}
.bottom-box h3{
    font-size:19px;
}
.download-btn,
.pay-btn{
    font-size:13px;
    padding:12px;
}
}
.fee-title{
    display:flex;
    align-items:center;
    gap:12px;
    font-weight:600;
}
.fee-title i{
    width:38px;
    height:38px;
    border-radius:10px;
    background:#EEF5FF;
    color:#2563EB;
    display:flex;
    align-items:center;
    justify-content:center;
    font-size:18px;
}
/* =====================================================
FADE ANIMATION
===================================================== */
.student-card{
    animation:fadeUp .5s ease;
}
.summary-grid{
    animation:fadeUp .7s ease;
}
.content-grid{
    animation:fadeUp .9s ease;
}
.bottom-card{
    animation:fadeUp 1.1s ease;
}
@keyframes fadeUp{
    from{
        opacity:0;
        transform:translateY(30px);

    }
    to{
        opacity:1;
        transform:translateY(0);
    }
}</style>
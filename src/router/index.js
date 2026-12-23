import { createRouter, createWebHistory } from "vue-router";

import DefaultLayout from "../layouts/DefaultLayout.vue";

import StudentLogin from "../view/studentLogin.vue";
import StudentDashboard from "../view/studentDashboard.vue";
import Attendance from "../view/Attendance.vue";
import StudentTimetable from "../view/StudentTimetable.vue";
import StudentFees from "../view/StudentFees.vue";
import StudentHomework from "../view/StudentHomework.vue";
import StudentComplaint from "../view/StudentComplaint.vue";
import StudentAchievements from "../view/StudentAchievements.vue";
import ExamTimetable from "../view/ExamTimetable.vue";
import ExamResult from "../view/ExamResult.vue";
import StudentProfile from "../view/StudentProfile.vue";
import StudentTransport from "../view/StudentTransport.vue";
import StudentNoticeboard from "../view/StudentNoticeboard.vue";
import ClassTest from "../view/ClassTest.vue";
import PrivacyPolicy from "../view/PrivacyPolicy.vue";
import TermsConditions from "../view/TermsConditions.vue";
import AboutApp from "../view/AboutApp.vue";
import HelpSupport from "../view/HelpSupport.vue";
import StudentFeedback from "../view/StudentFeedback.vue";
const router = createRouter({

    history: createWebHistory(),

    routes: [

        {
            path: "/",
            component: StudentLogin
        },

        {
            path: "/",

            component: DefaultLayout,

            children: [

                {
                    path: "dashboard",
                    component: StudentDashboard
                },

                {
                    path: "attendance",
                    component: Attendance
                },

                {
                    path: "StudentTimetable",
                    component: StudentTimetable
                },

                {
                    path: "StudentFees",
                    component: StudentFees
                },
                {
                    path: "StudentHomework",
                    component: StudentHomework
                },
                {
                    path: "StudentHomework",
                    component: StudentHomework
                },
                {
                    path: "StudentComplaint",
                    component: StudentComplaint
                }
                ,{
                    path: "StudentAchievements",
                    component: StudentAchievements
                }
                ,{
                    path: "ExamTimetable",
                    component: ExamTimetable
                }
                ,
                {
                    path: "ExamResult",
                    component: ExamResult
                }
                ,
                {
                    path: "StudentProfile",
                    component: StudentProfile 
                }
                ,
                {
                    path: "StudentTransport",
                    component: StudentTransport
                },
                
                {
                    path: "StudentNoticeboard",
                    component: StudentNoticeboard
                },
                
                
                {
                    path: "ClassTest",
                    component: ClassTest
                }
                ,
                
                {
                    path: "PrivacyPolicy",
                    component: PrivacyPolicy
                }
                ,
                
                {
                    path: "TermsConditions",
                    component: TermsConditions
                }
                ,
                
                {
                    path: "AboutApp",
                    component: AboutApp
                },
                
                {
                    path: "HelpSupport",
                    component: HelpSupport
                },
                {
                    path: "StudentFeedback",
                    component: StudentFeedback
                }


            ]

        }

    ]

});

router.beforeEach((to, from, next) => {
    const hasSession =
        Boolean(localStorage.getItem("student_token")) &&
        Boolean(localStorage.getItem("student_id"));

    if (to.path !== "/" && !hasSession) {
        next("/");
        return;
    }

    next();
});

export default router;
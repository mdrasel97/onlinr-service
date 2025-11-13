import { createBrowserRouter } from "react-router";
import Root from "../Root/Root";
import Home from "../All-Page/Home/Home";

import Error from "../All-Page/Error/Error";
import BranchesList from "../All-Page/BranchesList/BranchesList";
import CourseList from "../All-Page/CourseList/CourseList";

import StudentResult from "../All-Page/StudentResult/StudentResult";
import Institutes from "../All-Page/Institutes/Institutes";
import PrivateRouts from "../Routs/PrivateRouts";

import Login from "../All-Page/Authintications/Login";
import Register from "../All-Page/Authintications/Register";
import DashBoardLayout from "../layouts/DashBoardLayout";

import AddCourse from "../DashBoardPages/AddCourse";
import UserProfileAndAgreement from "../DashBoardPages/Profile/UserProfileAndAgreement";
import RemoveCourses from "../DashBoardPages/RemoveCourse/RemoveCourses";

import StudentsList from "../DashBoardPages/StudentsList/StudentsList";
import ALLStudents from "../All-Page/ALLStudents/ALLStudents";
import ExamSuggestion from "../DashBoardPages/Branches-All-Page/ExamSuggestion/ExamSuggestion";

import OMRSheet from "../DashBoardPages/Branches-All-Page/OMRSheet/OMRSheet";
import UpdatePassword from "../DashBoardPages/Branches-All-Page/UpdatePassword/UpdatePassword";
import RequestedBranches from "../DashBoardPages/RequestedBranches/RequestedBranches";

import ExamQuestion from "../DashBoardPages/Branches-All-Page/ExamQuestion/ExamQuestion";
import NewStudent from "../DashBoardPages/Branches-All-Page/AllStudent/BranchStudents";
import AllStudent from "../DashBoardPages/Branches-All-Page/AllStudent/BranchStudents";

import BranchStudents from "../DashBoardPages/Branches-All-Page/AllStudent/BranchStudents";
import ADDBranches from "../DashBoardPages/ALLBranches/ADDBranches";
import AllStudents from "../DashBoardPages/AllStudents/AllStudentsDashBoardPage";

import AllStudentsDashBoardPage from "../DashBoardPages/AllStudents/AllStudentsDashBoardPage";
import FooterAdd from "../DashBoardPages/FooterAdd/FooterAdd";
import FooterList from "../DashBoardPages/FooterAdd/FooterList/FooterList";

import AdminForm from "../DashBoardPages/FooterAdd/AdminForm/AdminForm";
import SuccessStudents from "../DashBoardPages/FooterAdd/SuccessStudents/SuccessStudents";
import HomeSlider from "../DashBoardPages/FooterAdd/HomeSlider/HomeSlider";

import InfoCard from "../DashBoardPages/FooterAdd/InfoCard/InfoCard";
import SubjectAdder from "../DashBoardPages/AddSubjectSuggestion/SubjectAdder";
import ContactForm from "../All-Page/Home/ContactForm";

import OnlineExam from "../All-Page/OnlineExam/OnlineExam";
import BranchMessage from "../DashBoardPages/branchMessage/branchMessage";
import SdutentReview from "../All-Page/Review/SdutentReview";

import OnlineExamPageAddAdmin from "../DashBoardPages/OnlineExamPageAddAdmin/OnlineExamPageAddAdmin";
import StudentReviewAdmin from "../DashBoardPages/StudentReviewAdmin/StudentReviewAdmin";
import QuestionBulkUploader from "../DashBoardPages/JsonExamQus/QuestionBulkUploader";

import QuestionBulkRemover from "../DashBoardPages/JsonExamQus/QuestionBulkRemover";
import AdminMessageOMRSheet from "../DashBoardPages/AdminMessageOMRSheet/AdminMessageOMRSheet";
import BeanseMessageOMRSheet from "../DashBoardPages/BeanseMessageOMRSheet/BeanseMessageOMRSheet";

import AdminMessagingAdd from "../DashBoardPages/AdminMessageOMRSheet/AdminMessagingAdd/AdminMessagingAdd";
import NoticeBoardOne from "../All-Page/Home/ReactFastMarquee/NoticeBoard/NoticeBoardOne";
import NoticeBoardTwo from "../All-Page/Home/ReactFastMarquee/NoticeBoard/NoticeBoardTwo";

import NoticeBoardTree from "../All-Page/Home/ReactFastMarquee/NoticeBoard/NoticeBoardTree";
import NoticeBoardFive from "../All-Page/Home/ReactFastMarquee/NoticeBoard/NoticeBoardFive";
import NoticeBoardFour from "../All-Page/Home/ReactFastMarquee/NoticeBoard/NoticeBoardFour";

import AllTable from "../All-Page/Home/ReactFastMarquee/NoticeBoard/AllTable/AllTable";
import NoticeBoardPush from "../DashBoardPages/NoticeBoardAdmin/NoticeBoardPush";
import NoticeBoardAdd from "../DashBoardPages/NoticeBoardAdmin/NoticeBoardAdd";

import AllTableAdminPost from "../DashBoardPages/AllTableAdmin/AllTableAdminPost";
import AllTableAdminAdd from "../DashBoardPages/AllTableAdmin/AllTableAdminAdd";
import AcceptedBranches from "../DashBoardPages/AcceptedBranches/AcceptedBranches";
import StudentsListAdmin from "../DashBoardPages/StudentsListAdmin/StudentsListAdmin";
import NoticeAdd from "../DashBoardPages/NoticeAdd/NoticeAdd";

const Router = createBrowserRouter([
  {
    path: "/",
    element: <Root />,
    children: [
      {
        index: true,
        element: <Home />,
      },

      {
        path: "CourseList",
        element: <CourseList />,
        loader: () => fetch("https://work-two-one.vercel.app/numberOfCourses"),
      },
      {
        path: "Login",
        element: <Login></Login>,
      },
      {
        path: "Register",
        element: <Register></Register>,
      },
      {
        path: "BranchesList",
        element: <BranchesList />,
      },
      {
        path: "ExamSuggestion",
        element: <ExamSuggestion />,
      },

      {
        path: "StudentResult",
        element: <StudentResult />,
      },

      {
        path: "SdutentReview",
        element: <SdutentReview />,
      },
      {
        path: "Institutes",
        element: <Institutes />,
      },
      {
        path: "ALLStudents",
        element: <ALLStudents />,
      },
      {
        path: "ContactForm",
        element: <ContactForm></ContactForm>,
      },
      {
        path: "OnlineExam",
        element: <OnlineExam></OnlineExam>,
      },
      {
        path: "NoticeBoardOne",
        element: <NoticeBoardOne></NoticeBoardOne>,
      },
      {
        path: "NoticeBoardTwo",
        element: <NoticeBoardTwo></NoticeBoardTwo>,
      },
      {
        path: "NoticeBoardTree",
        element: <NoticeBoardTree></NoticeBoardTree>,
      },
      {
        path: "NoticeBoardFive",
        element: <NoticeBoardFive></NoticeBoardFive>,
      },
      {
        path: "NoticeBoardFour",
        element: <NoticeBoardFour></NoticeBoardFour>,
      },
      {
        path: "AllTable",
        element: <AllTable></AllTable>,
      },
      {
        path: "*",
        element: <Error />,
      },
    ],
  },
  {
    path: "/dashBoard",
    element: (
      <PrivateRouts>
        {" "}
        <DashBoardLayout></DashBoardLayout>
      </PrivateRouts>
    ),
    children: [
      {
        path: "/dashBoard/profile",
        element: (
          <PrivateRouts>
            {" "}
            <UserProfileAndAgreement></UserProfileAndAgreement>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/bulkQuestions",
        element: (
          <PrivateRouts>
            {" "}
            <QuestionBulkUploader></QuestionBulkUploader>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/bulkQuestionsRemover",
        element: (
          <PrivateRouts>
            {" "}
            <QuestionBulkRemover></QuestionBulkRemover>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/NoticeAdd",
        element: (
          <PrivateRouts>
            {" "}
            <NoticeAdd></NoticeAdd>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/addCourse",
        element: (
          <PrivateRouts>
            <AddCourse></AddCourse>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/branchMessage",
        element: (
          <PrivateRouts>
            <BranchMessage></BranchMessage>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/addSubjectSuggestion",
        element: (
          <PrivateRouts>
            {" "}
            <SubjectAdder></SubjectAdder>
          </PrivateRouts>
        ),
      },

      {
        path: "/dashBoard/removeCourses",
        element: (
          <PrivateRouts>
            {" "}
            <RemoveCourses></RemoveCourses>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/requestedBranches",
        element: (
          <PrivateRouts>
            {" "}
            <RequestedBranches></RequestedBranches>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/acceptedBranches",
        element: (
          <PrivateRouts>
            {" "}
            <AcceptedBranches></AcceptedBranches>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/ExamQuestion",
        element: (
          <PrivateRouts>
            <ExamQuestion></ExamQuestion>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/ExamSuggestion",
        element: (
          <PrivateRouts>
            <ExamSuggestion></ExamSuggestion>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AdminMessageOMRSheet",
        element: (
          <PrivateRouts>
            <AdminMessageOMRSheet></AdminMessageOMRSheet>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/BeanseMessageOMRSheet",
        element: (
          <PrivateRouts>
            <BeanseMessageOMRSheet></BeanseMessageOMRSheet>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AdminMessagingAdd",
        element: (
          <PrivateRouts>
            <AdminMessagingAdd></AdminMessagingAdd>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/BranchStudents",
        element: (
          <PrivateRouts>
            {" "}
            <BranchStudents></BranchStudents>
          </PrivateRouts>
        ),
        loader: () => fetch("https://work-two-one.vercel.app/StudentsList"),
      },
      {
        path: "/dashBoard/OMRSheet",
        element: (
          <PrivateRouts>
            {" "}
            <OMRSheet></OMRSheet>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/NoticeBoardPush",
        element: (
          <PrivateRouts>
            {" "}
            <NoticeBoardPush></NoticeBoardPush>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/NoticeBoardAdd",
        element: (
          <PrivateRouts>
            {" "}
            <NoticeBoardAdd></NoticeBoardAdd>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AllTableAdminPost",
        element: (
          <PrivateRouts>
            {" "}
            <AllTableAdminPost></AllTableAdminPost>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AllTableAdminAdd",
        element: (
          <PrivateRouts>
            {" "}
            <AllTableAdminAdd></AllTableAdminAdd>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/UpdatePassword",
        element: (
          <PrivateRouts>
            <UpdatePassword></UpdatePassword>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AddStudent",
        element: (
          <PrivateRouts>
            <StudentsList></StudentsList>
          </PrivateRouts>
        ),
      },

      {
        path: "/dashBoard/ADDBranches",
        element: (
          <PrivateRouts>
            {" "}
            <ADDBranches></ADDBranches>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/OnlineExamPageAddAdmin",
        element: (
          <PrivateRouts>
            {" "}
            <OnlineExamPageAddAdmin></OnlineExamPageAddAdmin>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/FooterAdd",
        element: (
          <PrivateRouts>
            {" "}
            <FooterAdd></FooterAdd>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/StudentsListAdmin",
        element: (
          <PrivateRouts>
            {" "}
            <StudentsListAdmin></StudentsListAdmin>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/FooterList",
        element: (
          <PrivateRouts>
            {" "}
            <FooterList></FooterList>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AdminForm",
        element: (
          <PrivateRouts>
            {" "}
            <AdminForm></AdminForm>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/SuccessStudents",
        element: (
          <PrivateRouts>
            {" "}
            <SuccessStudents></SuccessStudents>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/HomeSlider",
        element: (
          <PrivateRouts>
            {" "}
            <HomeSlider></HomeSlider>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/StudentReviewAdmin",
        element: (
          <PrivateRouts>
            {" "}
            <StudentReviewAdmin></StudentReviewAdmin>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/InfoCard",
        element: (
          <PrivateRouts>
            {" "}
            <InfoCard></InfoCard>
          </PrivateRouts>
        ),
      },
      {
        path: "/dashBoard/AllStudentsDashBoardPage",
        element: (
          <PrivateRouts>
            {" "}
            <AllStudentsDashBoardPage></AllStudentsDashBoardPage>
          </PrivateRouts>
        ),
        loader: () => fetch("https://work-two-one.vercel.app/StudentsList"),
      },
    ],
  },
]);

export default Router;

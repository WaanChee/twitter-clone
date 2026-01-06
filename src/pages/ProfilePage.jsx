import { getAuth } from "firebase/auth";
import { useContext, useEffect } from "react";
import { Container, Row } from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../components/AuthProvider";
//import useLocalStorage from "use-local-storage";
import ProfileSideBar from "../components/ProfileSideBar";
import ProfileMidBody from "../components/ProfileMidBody";

export default function ProfilePage() {
  // const [authToken, setAuthToken] = useLocalStorage("authToken", "");
  // const navigate = useNavigate();

  // // Check for authToken immediately upon component mount and whenever authToken changes
  // useEffect(() => {
  //   if (!authToken) {
  //     navigate("/");
  //   }
  // }, [authToken, navigate]);

  // const handleLogout = () => {
  //   setAuthToken(""); // Clear token from localstorage
  // };

  const auth = getAuth();
  const navigate = useNavigate();
  const { currentUser } = useContext(AuthContext);

  // // For Testing purposes
  // // Check for currentUser is logged in
  // if (!currentUser) {
  //   navigate("/login"); // Redirect to login if user not logged in
  // }

  // Check for currentUser is logged in
  useEffect(() => {
    if (!currentUser) {
      navigate("/login"); // Redirect to login if user not logged in
    }
  }, [currentUser, navigate]);

  const handleLogout = () => {
    auth.signOut();
  };

  return (
    <>
      <Container>
        <Row>
          <ProfileSideBar handleLogout={handleLogout} />
          <ProfileMidBody />
        </Row>
      </Container>
    </>
  );
}

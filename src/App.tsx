import { useState, FormEvent } from "react";
import styled, { createGlobalStyle } from "styled-components";

import useFormInput from "./hooks/useFormInput";
import AccountDetailsForm from "./components/AccountDetailsForm";
import PasswordDetails from "./components/PasswordDetails";
import ConfirmDetailsPage from "./components/ConfirmDetailsPage";

interface UserData {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const INITIAL_DATA: UserData = {
  firstName: "",
  lastName: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const GlobalStyle = createGlobalStyle`
body{
  display:flex;
  flex-direction:column;
  align-items:center;
  justify-content:center;
  min-height:100vh
}
`;

const Container = styled.div`
  position: relative;
  background-color: white;
  border: 1px solid black;
  padding: 2rem;
  margin: 1rem;
  border-radius: 0.5rem;
  font-family: arial;
  max-width: max-content;
`;
const Counter = styled.div`
  position: absolute;
  top: 0.5rem;
  right: 0.5rem;
`;

const ButtonGroup = styled.div`
  display: flex;
  gap: 0.5rem;
  justify-content: flex-end;
  margin-top: 1rem;
`;
const Btn = styled.button``;
const ErrorMessage = styled.p`
  margin-top: 0.75rem;
  color: #b91c1c;
  font-size: 0.875rem;
`;

function App() {
  const [data, setData] = useState(INITIAL_DATA);
  const [passwordError, setPasswordError] = useState("");

  const updateFields = (fields: Partial<UserData>) => {
    setData((prev) => ({ ...prev, ...fields }));

    if ("password" in fields || "confirmPassword" in fields) {
      setPasswordError("");
    }
  };

  const {
    currentPage,
    currentStepIndex,
    back,
    next,
    steps,
    isFirstPage,
    isLastPage,
  } = useFormInput([
    <AccountDetailsForm {...data} updateFields={updateFields} />,
    <PasswordDetails
      {...data}
      updateFields={updateFields}
      passwordError={passwordError}
    />,
    <ConfirmDetailsPage {...data} />,
  ]);

  const handleNext = (e: FormEvent) => {
    e.preventDefault();

    const isPasswordStep = currentStepIndex === 1;
    const passwordsMatch = data.password === data.confirmPassword;

    if (isPasswordStep && !passwordsMatch) {
      setPasswordError("Passwords do not match. Please enter the same password in both fields.");
      return;
    }

    if (!isLastPage) return next();

    if (!passwordsMatch) {
      setPasswordError("Passwords do not match. Please enter the same password in both fields.");
      back();
      return;
    }

    setPasswordError("");
    alert("Form completed successfully!");
  };

  return (
    <Container>
      <GlobalStyle />
      <form onSubmit={handleNext}>
        <Counter>
          {currentStepIndex + 1} / {steps.length}
        </Counter>
        {currentPage}
        {passwordError && (
          <ErrorMessage id="password-error" role="alert" aria-live="polite">
            {passwordError}
          </ErrorMessage>
        )}

        <ButtonGroup>
          {!isFirstPage && (
            <Btn type="button" onClick={back}>
              Back
            </Btn>
          )}

          <Btn type="submit">{isLastPage ? "Submit" : "Next"}</Btn>
        </ButtonGroup>
      </form>
    </Container>
  );
}

export default App;

import FormWrapper from "./FormWrapper";

interface Password {
  password: string;
  confirmPassword: string;
}

interface PasswordDetailsprops extends Password {
  updateFields: (fields: Partial<Password>) => void;
  passwordError?: string;
}

function PasswordDetails({
  password,
  confirmPassword,
  updateFields,
  passwordError,
}: PasswordDetailsprops) {
  const errorDescription = passwordError ? "password-error" : undefined;

  return (
    <FormWrapper title="User Password">
      <label htmlFor="password">Password :</label>
      <input
        type="password"
        id="password"
        autoFocus
        value={password}
        onChange={(e) => updateFields({ password: e.target.value })}
        required
        aria-invalid={Boolean(passwordError)}
        aria-describedby={errorDescription}
      />

      <label htmlFor="confirm-password">Confirm Password :</label>
      <input
        type="password"
        id="confirm-password"
        value={confirmPassword}
        onChange={(e) => updateFields({ confirmPassword: e.target.value })}
        required
        aria-invalid={Boolean(passwordError)}
        aria-describedby={errorDescription}
      />
    </FormWrapper>
  );
}

export default PasswordDetails;

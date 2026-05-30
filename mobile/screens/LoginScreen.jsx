import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { useDispatch, useSelector } from "react-redux";

import Button from "../components/Button";
import Input from "../components/Input";
import {
  requestOTPThunk,
  verifyOTPThunk,
} from "../store/slices/authSlice";
import styles from "./LoginScreen.styles";

export default function LoginScreen() {
  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");

  const handleRequestOTP = async () => {
    try {
      await dispatch(requestOTPThunk(email.trim())).unwrap();
      setStep(2);
    } catch (requestError) {
    }
  };

  const handleVerifyOTP = async () => {
    try {
      await dispatch(
        verifyOTPThunk({ email: email.trim(), otp: otp.trim() })
      ).unwrap();
    } catch (verifyError) {
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={styles.container}
    >
      <View style={styles.content}>
        <Text style={styles.title}>Task Manager</Text>
        <Text style={styles.subtitle}>
          {step === 1
            ? "Enter your email to continue"
            : "Enter the OTP sent to your email"}
        </Text>

        <Input
          autoCapitalize="none"
          autoComplete="email"
          editable={!loading && step === 1}
          keyboardType="email-address"
          onChangeText={setEmail}
          placeholder="Email address"
          value={email}
        />

        {step === 2 ? (
          <Input
            editable={!loading}
            keyboardType="number-pad"
            maxLength={6}
            onChangeText={setOtp}
            placeholder="6-digit OTP"
            value={otp}
          />
        ) : null}

        {error ? <Text style={styles.error}>{error}</Text> : null}

        <Button
          disabled={loading}
          loading={loading}
          onPress={step === 1 ? handleRequestOTP : handleVerifyOTP}
          title={step === 1 ? "Send OTP" : "Verify"}
        />
      </View>
    </KeyboardAvoidingView>
  );
}

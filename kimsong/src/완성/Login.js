import React, { useState } from "react";
import "./Login.css";

function Login() {
  let [id, setId] = useState('');
  let [email, setEmail] = useState('');
  let [pw, setPw] = useState('');

  return (
    <div className="App">
      <div className="signup-container">
        <h1 className="title">PETLY</h1>

        <form className="signup-form">
          <input
            type="text"
            placeholder="아이디"
            value={id}
            onChange={(e) => setId(e.target.value)}
          />
          <input
            type="email"
            placeholder="이메일"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="비밀번호"
            value={pw}
            onChange={(e) => setPw(e.target.value)}
          />

          <button type="submit">회원가입</button>
        </form>

        <p className="login-text">
          계정이 있으신가요? <a href="#">로그인</a>
        </p>
      </div>
    </div>
  );
}

export default Login;
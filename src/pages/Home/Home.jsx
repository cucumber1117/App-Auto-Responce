import React from 'react';
import styles from './Home.module.css';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const navigate = useNavigate();

  const handleStart = () => {
    navigate('/Create_p'); // 次の画面（/input）へ遷移
  };

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>AI返信アシスタント</h1>
      <p className={styles.description}>
        「返信したほうがいいかな…」と悩んだとき、<br />
        AIが丁寧・カジュアル・断り風などの返信例を提案します。<br />
        忙しいとき、気まずいときでも、ワンタップで返信完了！
      </p>
      <button className={styles.startButton} onClick={handleStart}>
        返信を作る
      </button>
    </div>
  );
};

export default Home;

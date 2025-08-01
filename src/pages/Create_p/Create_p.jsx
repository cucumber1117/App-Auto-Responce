import React, { useState } from 'react';
import styles from './Create_p.module.css';
import { useNavigate } from 'react-router-dom';
import useReplyStore from '@/store/useReplyStore';

const Create_p = () => {
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const setOriginalMessage = useReplyStore((state) => state.setOriginalMessage);
  const setReplies = useReplyStore((state) => state.setReplies);

  const handleConfirm = async () => {
    if (!message.trim()) {
      alert('メッセージを入力してください。');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch('http://localhost:4000/api/generate-replies', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      });

      const data = await res.json();
      setOriginalMessage(message);
      setReplies(data.replies || []);
      navigate('/result');
    } catch (err) {
      alert('返信の生成に失敗しました。');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>送られてきたメッセージを入力してください。</h2>
      <p className={styles.description}>メッセージの入力</p>
      <textarea
        className={styles.textarea}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="ここにメッセージを入力してください..."
        rows={6}
        disabled={loading}
      />
      <button
        className={styles.confirmButton}
        onClick={handleConfirm}
        disabled={loading}
      >
        確定
      </button>

      {loading && <p className={styles.loading}>作成中...</p>}
    </div>
  );
};

export default Create_p;

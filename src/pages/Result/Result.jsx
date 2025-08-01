import React from 'react';
import styles from './Result.module.css';
import useReplyStore from '@/store/useReplyStore';

const Result = () => {
  const originalMessage = useReplyStore((state) => state.originalMessage);
  const replies = useReplyStore((state) => state.replies);

  if (!originalMessage) {
    return <p className={styles.error}>メッセージがありません。最初からやり直してください。</p>;
  }

  if (!replies.length) {
    return <p className={styles.loading}>返信案を作成中…</p>;
  }

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>返信案</h2>
      <ul className={styles.list}>
        {replies.map((reply, i) => (
          <li key={i} className={styles.listItem}>
            <strong className={styles.label}>{['丁寧', 'カジュアル', '断り風'][i]}</strong>: {reply}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Result;

import { create } from 'zustand';

const useReplyStore = create((set) => ({
  originalMessage: '',
  replies: [],
  setOriginalMessage: (message) => set(() => ({ originalMessage: message })),
  setReplies: (replies) => set(() => ({ replies })),
  clear: () => set(() => ({ originalMessage: '', replies: [] })),
}));

export default useReplyStore;

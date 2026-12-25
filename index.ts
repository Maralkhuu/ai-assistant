type ChatTurn = {
  id: string;
  prompt: string;
  answer: string;
};

type GenerateImage = {
  url: string;
  prompt: string;
};

type Workspace = {
  error: Error | undefined;
  turns: ChatTurn[];
  pending: boolean;
  image: GenerateImage | null;
  send: (prompt: string) => Promise<boolean>;
};

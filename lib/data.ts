export type Folder = {
  id: string;
  name: string;
};

export type Link = {
  id: string;
  folderId: string;
  title: string;
  description: string;
  url: string;
  thumbnail?: string;
};

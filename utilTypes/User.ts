import { Types } from "mongoose";
export interface UserInterface {
  email: string;
  username: string;
  image: string;
  bookmarks: Types.ObjectId;
}

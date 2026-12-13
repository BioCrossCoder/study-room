import { WindowMessageType } from "./enums";

export type WindowMessageData = {
  [WindowMessageType.ContentResize]: {
    height: number;
    width: number;
  };
};

export type WindowMessage<T extends WindowMessageType> = {
  type: T;
  data: WindowMessageData[T];
};

export type ListResult<T> = {
  list: T[];
  count: number;
};

export type SortItem = {
  field: string;
  direction: "asc" | "desc";
};

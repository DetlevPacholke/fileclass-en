// Extension points of the user interface. FileClass itself needs no extension.
import type { ReactNode } from "react";
import type { FileRow, PageProps } from "./api";

export type Page = { id: string; label: string; icon: ReactNode; Page: (props: PageProps) => ReactNode };
export const pages: Page[] = [];
export const filters: { key: string; label: string; options: string[] }[] = [];
export const columns: { title: string; Cell: (props: { file: FileRow }) => ReactNode }[] = [];
export const Overview: ((props: PageProps) => ReactNode) | null = null;
export const Details: ((props: PageProps & { file: FileRow; changed: () => void }) => ReactNode) | null = null;

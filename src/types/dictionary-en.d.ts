// src/types/dictionary-en.d.ts
declare module "dictionary-en" {
  type Dictionary = any;
  function dictionary(callback: (err: any, dict: Dictionary) => void): void;
  export default dictionary;
}

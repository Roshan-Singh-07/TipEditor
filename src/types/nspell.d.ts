declare module "nspell" {
  interface NSpell {
    correct(word: string): boolean;
    suggest(word: string): string[];
    add(word: string): void;
    remove(word: string): void;
  }

  function nspell(dict: any): NSpell;
  function nspell(aff: string, dic: string): NSpell;

  export = nspell;
}

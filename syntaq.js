class syntaq {
    static languages = {};

    static grammarize(xmlText) {
        return DefinitionParser.parse(xmlText);
    }

    static tokenize(text, language) {
        const xmlText = this.languages[language];
        const grammar = this.grammarize(xmlText);

        const stateMachine = new SyntaqStateMachine(grammar);
        const tokens = stateMachine.tokenize(text);

        return tokens;
    }
}

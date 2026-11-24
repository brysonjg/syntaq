class syntaq {
    static languages = {};

    static grammarize(xmlText) {
        return DefinitionParser.parse(xmlText);
    }

    static tokenize(text, language) {
        const xmlText = this.languages[language];
        const grammar = this.grammarize(xmlText);

        const stateMachean = new SyntaqStateMachine(grammar);
        const tokens = stateMachean.tokenize(text);

        return tokens;
    }
}

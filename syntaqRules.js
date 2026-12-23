const syntaqRules = {
    DetectChar() {
        if (this.text[0] === this.rule.char) {
            return this.rule.char;
        }
    },

    Detect2Chars() {
        if (text.length < 2) {
            return false;
        }

        if (this.text[0] === this.rule.char && this.text[1] === this.rule.char1) {
            return this.rule.char +  this.rule.char1;
        }
    },

    DetectSpaces() {
        const firstChar = this.text[0];
        const spaceChars = [" ", "\t", "\r"];

        if (spaceChars.includes(firstChar)) {
            return firstChar;
        }
    },

    StringDetect() {
        if (this.text.startsWith(this.rule.String)) {
            return this.rule.String;
        }
    },

    AnyChar() {
        if (this.rule.String.includes(this.text[0])) {
            return this.text[0];
        }
    },

    keyword() {
        const words = this.grammar.lists[this.rule.String];

        for (const word of words) {
            if (this.text.startsWith(word)) {
                return word;
            }
        }
    },

    RegExpr() {
        const regexp = new RegExp("^" + this.rule.String);
        const matches = regexp.exec(this.text);

        if (matches) {
            return matches[0];
        }
    },

    Int() {
        const delimiters = this.rule.wordDelimiters;
        const offset = this.position;
        if (offset > 0 && !delimiters.includes(this.source[offset - 1])) {
            return false;
        }

        let location = 0;

        while (location < this.text.length) {
            const numbcode = this.text.charCodeAt(location);
            if (numbcode > 57 || numbcode < 48) break;

            location++;
        }

        return this.text.slice(0, location);
    }
}

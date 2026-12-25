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

    RegExpr() {
        const regexp = new RegExp("^" + this.rule.String);
        const matches = regexp.exec(this.text);

        if (matches) {
            return matches[0];
        }
    },

    keyword() {
        const delimiters = this.rule.wordDelimiters;
        let offset = 0;

        while (this.text.length > offset && !delimiters.includes(this.text[offset])) {
            offset++;
        }
        if (offset == 0) {
            return false;
        }

        const keywords = this.grammar.lists[this.rule.String];
        const selectedSubsect = this.text.slice(0, offset);

        if (keywords.includes(selectedSubsect)) {
            return selectedSubsect;
        }

        return false; // TODO (See C++ Implementation)
    },

    Int() {
        const delimiters = this.rule.wordDelimiters;
        if (this.position > 0 && !delimiters.includes(this.prerangeChar)) {
            return false;
        }

        let offset = 0;

        while (offset < this.text.length) {
            const charCode = this.text.charCodeAt(offset);
            if (charCode > 57 || charCode < 48) break; // ascii range for numbers

            offset++;
        }

        return this.text.slice(0, offset);
    },

    WordDetect() {
        if (this.text.length < this.rule.String.length) {
            return false;
        }

        const delimiters = this.rule.wordDelimiters;

        if (this.position > 0
            && !delimiters.includes(this.prerangeChar)
            && !delimiters.includes(this.text[0])
        ){
            return false;
        }

        if (!this.text.startsWith(this.rule.String)) {
            return false;
        }

        if (this.text.length == this.rule.String.length
            || delimiters.includes(this.text[this.rule.String.length])
            || delimiters.includes(this.text[this.rule.String.length - 1])
        ){
            return this.rule.String;
        }
    }
}

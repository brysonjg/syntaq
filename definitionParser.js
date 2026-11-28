class DefinitionParser {
    static parse(xmlText) {
        const xmlParser = new DOMParser();
        const xmlDocument = xmlParser.parseFromString(xmlText, 'text/xml');

        const grammar = {
            lists: this.extractLists(xmlDocument),
            contexts: this.extractContexts(xmlDocument),
            itemDatas: this.extractItemDatas(xmlDocument),
        };

        return grammar;
    }

    static extractLists(xmlDocument) {
        const listElements = xmlDocument.querySelectorAll("list");
        const lists = {};

        for (const list of listElements) {
            const listItems = list.querySelectorAll("item");
            const listName = list.getAttribute("name");

            lists[listName] = Array.from(
                listItems,
                item => item.textContent
            );
        }

        return lists;
    }

    static resolveIncludes(contexts, name, resolving) {
        if (resolving.has(name)) {
            throw new Error(`This definition has a IncludeRules cycle.`);
        }

        resolving.add(name);

        const output = [];

        for (const rule of contexts[name].rules) {
            if (rule.type === "IncludeRules") {
                output.push(
                    ...this.resolveIncludes(contexts, rule.context, resolving)
                );
            } else {
                output.push(rule);
            }
        }

        resolving.delete(name);

        contexts[name].rules = output;

        return output;
    }

    static extractContexts(xmlDocument) {
        const contextContainer = xmlDocument.querySelector("contexts");
        const contextElements = contextContainer.querySelectorAll("context");
        const contexts = {};

        for (let context of contextElements) {
            const contextName = context.getAttribute("name");

            contexts[contextName] = {};

            for (let attribute of context.attributes) {
                if (attribute.name === "name") continue;

                contexts[contextName][attribute.name] = attribute.value;
            }

            contexts[contextName].rules = [];

            for (let rule of context.children) {
                const ruleType = rule.tagName;
                let attributes = {};

                for (let attribute of rule.attributes) {
                    attributes[attribute.name] = attribute.value;
                }

                contexts[contextName].rules.push({
                    type: ruleType,
                    ...attributes
                });
            }
        }

        // resolve includes
        for (let name of Object.keys(contexts)) {
            contexts[name].rules = this.resolveIncludes(
                contexts,
                name,
                new Set(),
            );
        }

        return contexts;
    }

    static extractItemDatas(xmlDocument) {
        const itemDataContainer = xmlDocument.querySelector("itemDatas");
        const itemDataElements = itemDataContainer.querySelectorAll("itemData");
        const itemDatas = {};

        for (let itemData of itemDataElements) {
            const itemDataName = itemData.getAttribute("name");

            itemDatas[itemDataName] = {};

            for (let attribute of itemData.attributes) {
                if (attribute.name === "name") continue;

                itemDatas[itemDataName][attribute.name] = attribute.value;
            }
        }

        return itemDatas;
    }
}

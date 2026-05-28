function $(name) {
    const tag = document.createElement(name);

    const builder = (...args) => {
        if (args.length === 0) return tag;

        if (args.length === 1) {
            if (typeof(args[0]) === 'string')
                tag.appendChild(document.createTextNode(args[0]));
            else if (typeof(args[0]) === 'function')
                tag.appendChild(args[0]());
            else
                tag.appendChild(args[0]);
            return builder;
        }

        if (args.length === 2) {
            if (typeof(args[1]) === 'function')
                tag.addEventListener(args[0], args[1]);
            else
                tag.setAttribute(args[0], args[1]);
            return builder;
        }

        throw new Error('unexpected number of arguments');
    };

    return builder;
}

function mount(root, app) {
    const refresh = () => {
        const next = app(refresh)();
        root.replaceChild(next, current);
        current = next;
    };

    let current = app(refresh)();
    root.appendChild(current);
}

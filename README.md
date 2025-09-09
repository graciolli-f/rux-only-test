# RUBRIC (RUX) - Constraint-Only Experiment

A quick experiment to show that LLMs can take structured constraints as prompts without additional context. 

## What We Tested

We gave an LLM (Claude-4-Sonnet) in Cursor some .rux files + the [Rubric ecosystem](https://github.com/graciolli-f/Rubric). The only prompt we gave it was: *"Implement this app using the rux files."* It generated a fully-functioning React app in one shot (no compiling or syntax errors, no bugs) that followed the constraints. 

See `cursor_implement_app_using_rux_files.md` for chat output. 

That was interesting, so we're documenting the experiment. You can find a deeper dive into why it's interesting on the [Midspiral blog](#). 

## Input Files

```
├── .cursorrules
└── rubric/
    ├── app/
    │   ├── components/
    │   │   ├── Header.rux
    │   │   ├── TodoItem.rux
    │   │   └── TodoList.rux
    │   ├── types/
    │   │   └── Todo.rux
    │   └── App.rux
    ├── templates/
    │   ├── container.rux.template
    │   ├── data.rux.template
    │   ├── guard.rux.template
    │   ├── hook.rux.template
    │   ├── presentation.rux.template
    │   ├── provider.rux.template
    │   ├── service.rux.template
    │   ├── state.rux.template
    │   └── utility.rux.template
    ├── ARCHITECTURE.yaml
    ├── DesignSystem.rux
    ├── GlobalSpecs.rux
    ├── package.json
    ├── package-lock.json
    ├── RUBRIC.md
    ├── rux-parser.js
    ├── rux-parser-generated.js
    ├── RUX-SYNTAX-SPEC.md
    ├── simplified-rux.pegjs
    ├── validate.js
    └── validate-legacy.js
```

## Running It

Prompt: Implement this app using the rux files

That's it. Cursor runs on its own and automatically validates after that. 

## Results

Functional, well-architected simple to-do application in one go. 

To try it, run:
`npm i && npm run dev`

## Implications 

- LLMs can translate simple architectural and behavioral constraints without explicit implementation instructions
- Structured specifications might be sufficient context for code generation
- Constraint patterns (like pattern.memoization) work as implicit implementation hints
- Architecture-as-code could enable consistent AI-assisted development
- Current validation can enforce general constraints but needs refinement for practical use

## Limitations & Snags

- Todo app is very simple and well-known to LLMs
- Ignored one of the constraints from the GlobalSpecs.rux file: `deny io.console.*`
- Files like `main.tsx` and CSS modules were generated without corresponding .rux files

## Status

This is a rough prototype to explore whether constraint specifications are useful on their own. 

## License

MIT
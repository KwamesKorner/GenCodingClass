# Flurb development

Teach computational thinking through play for grades 2–5. Use short prompts, meaningful constraints, and examples students can trace. Distinguish predicting, completing, debugging, building, optimizing and explaining. Keep classic Flurb available. The extension is a static sibling page using the site's Blockly 10 dependency, custom instruction blocks and a bounded interpreter. It has no backend or build dependency.

Edit build.py as the curriculum source. Run python3 worlds/test.py from the repository root to regenerate levels.js and exercise every solution through engine.js. Use Node or macOS JavaScript for Automation. Preserve top-left zero-based coordinates, single orthogonal moves and [x,y,"|"] lava. Check all branches, inventory order and return paths. Keep answers out of student-facing prompts. Local progress is device-specific practice data.

For browser QA serve the repository root with python3 -m http.server 8000. Open /flurb.html and /worlds/. Verify CDN loading, XML import, touch dragging, nested loops, reset during animation, card switching, predictions, all 30 completions and persistence after reload. Check narrow screens and classic gameplay. Test the Amplify branch preview when available. Verify the configured publishing directory includes worlds and nested URLs serve the correct assets. Never claim a deployment without checking it.

Remaining opportunities include richer free-response explanations, native Blockly procedure and list interoperability, and teacher analytics. Keep student data local unless explicitly requested.

# Incremental Build & Safety Protocol

1. **Pre-Flight Check:** Before starting, check `PROGRESS.md` in the root folder. If it exists, resume from the first unchecked task. If not, inspect the existing game files and create `PROGRESS.md` with a checklist of remaining tasks.
2. **One File at a Time:** Never hold multiple uncreated files in memory. Design one file, write it completely to disk immediately with no TODO placeholders, and check it off in `PROGRESS.md`.
3. **Sub-Agent Delegation:** Always use the Task tool subagent for boilerplate, helper functions, and searches so they run on the free/flash pool.
4. **Git Auto-Save:** After every single file written or edited on disk, run `git add -A && git commit -m "checkpoint: <filename>"` so progress is permanently saved.

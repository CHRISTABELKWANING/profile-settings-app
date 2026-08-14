AI-Assisted Development Workflow Comparison

This exercise compared two approaches to building a profile settings form with GitHub Copilot. Both implementations were created independently on separate Git branches: vague-prompt and precise-prompt.

For Round 1, I used the intentionally vague prompt: “Build a settings form for this app.” Copilot created a SettingsForm.tsx component, CSS, state management, and localStorage handling. However, it made an important integration mistake: the settings component was imported into App.tsx but was not rendered. The browser therefore continued to display the original Vite starter interface. The production build still passed, which showed that compilation alone was not enough to verify correctness. I had to inspect the generated code and test the application manually to catch the issue.

For Round 2, I used a precise prompt containing file references, requirements, validation rules, accessibility constraints, example behavior, and a verification step. Copilot created the settings form and integrated it into the application. It included controlled inputs, required display-name validation, email-format validation, visible validation messages, keyboard navigation, visible focus states, localStorage persistence, and a successful-save message. The production build passed with TypeScript and Vite verification.

The precise workflow required more planning and produced more changes. The branch comparison showed five files changed, with 391 insertions and 341 deletions. The diff also showed specific improvements such as replacing the Vite starter interface and adding form-specific styling, including :focus-visible styles for keyboard accessibility.

The review effort was higher in Round 1 because the vague prompt left more decisions to the AI and required me to discover the missing component integration manually. Round 2 required more effort in writing the prompt, but less corrective work afterward because the expected behavior was clearly specified and verified.

The main lesson is that AI output should not be judged only by whether it compiles. Precise specifications, examples, explicit constraints, and verification produce a more reliable result and make review easier. AI can accelerate implementation, but human testing is still necessary to catch functional mistakes.
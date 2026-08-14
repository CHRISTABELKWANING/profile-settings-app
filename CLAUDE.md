Project Rules
1. Use controlled React form inputs

All settings form fields must use React state and controlled inputs. Do not introduce uncontrolled inputs for the settings form. Every field must have a corresponding state value and update handler.

2. Validate before saving

The settings form must validate required fields and input formats before saving. Display name must not be empty, and email must use a valid email format. Invalid submissions must not update localStorage or display a success message.

3. Keep form controls accessible

Every form control must have a properly associated <label>. The form must be keyboard navigable, and focused controls must have a visible focus indicator. Do not use color alone to communicate validation or focus state.

4. Preserve saved settings

Settings saved by the user must be persisted using localStorage and restored when the application loads. Changes to the form must not remove previously saved valid settings unless the user explicitly replaces them.

5. Verify before considering changes complete

After modifying the settings feature, run the project's production build with npm run build. Test both valid and invalid form submissions in the browser before considering the feature complete. Check that validation messages appear correctly and that successful settings persist after a page reload.
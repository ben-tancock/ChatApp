const formData = {
	username: 'testusername',
	password: 'P@55w0rd!!',
	email: 'testemailgmail.com',
};

// Define the structure of a validation rule
type ValidationRule =
	| { type: 'minlength'; value: number }
	| { type: 'maxlength'; value: number }
	| { type: 'required'; value: boolean }
	| { type: 'pattern'; value: RegExp };

// Define the structure of the validation template
type ValidationTemplate = {
	username: ValidationRule[];
	password: ValidationRule[];
	email: ValidationRule[];
};

const validityTemplate: ValidationTemplate = {
	username: [
		{ type: 'minlength', value: 8 },
		{ type: 'required', value: true },
	],
	password: [
		{ type: 'minlength', value: 10 },
		{ type: 'maxlength', value: 20 },
		{
			type: 'pattern',
			value: /((?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[\W_])).{8,20}$/,
		},
	],
	email: [
		{ type: 'minlength', value: 10 },
		{ type: 'maxlength', value: 20 },
		{ type: 'pattern', value: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/ },
	],
};

// return array of errors (if given fields in formdata don't pass validity rules in valTemplate)
// possible fields: username, email, password
// possible val rules: minlength, maxlength, required, pattern (regex)
function processFormData(
	fData: typeof formData,
	valTemplate: ValidationTemplate
): string[] {
	const errorArray: string[] = [];

	// you can iterate through fields in an object like it's an array... cool!
	// we should probably get fields in formData AND fields in valTemplate and compare but we'll do this later
	for (const field in valTemplate) {
		// console.log('\nfield:');
		// console.log(field);

		// get fData field we're executing the rule on
		let fDataField = '';
		switch (field) {
			case 'username':
				fDataField = fData.username;
				break;
			case 'password':
				fDataField = fData.password;
				break;
			case 'email':
				fDataField = fData.email;
				break;
		}

		// i was thinking of a way to do this, then the ai completely threw me off with this
		// I had no idea the soltn would look this way
		// as keyof is very cool tbh
		const rules = valTemplate[field as keyof ValidationTemplate]; // Get rules for the field
		// do something for each rule
		rules.forEach((rule) => {
			switch (rule.type) {
				case 'minlength':
					if (fDataField.length < rule.value) {
						errorArray.push(
							`${field} must be at least ${rule.value} characters long`
						);
					}
					break;

				case 'maxlength':
					if (fDataField.length > rule.value) {
						errorArray.push(
							`${field} must be no more than ${rule.value} characters long`
						);
					}
					break;

				case 'required':
					if (!fDataField) {
						errorArray.push(`${field} is required`);
					}
					break;

				case 'pattern':
					if (!rule.value.test(fDataField)) {
						errorArray.push(`${field} must match the pattern ${rule.value}`);
					}
					break;

				default:
					errorArray.push(`${field} has an unknown validation rule`);
					break;
			}
		});
	}
	return errorArray;
}

const dataVal = processFormData(formData, validityTemplate);

export default function Micro1Problem() {
	return (
		<div>
			<p>
				You have 2 objects, a dataForm object and a validityTemplate object:
			</p>

			<p>dataForm object will look like:</p>

			<pre>{`{
  username: 'testusername',
  password: 'invalid-pass',
  email: 'invalid-email'
}`}</pre>

			<p>Your validityTemplate will look something like:</p>

			<pre>{`{
  username: [
    {min-length: 8},
    {required: "true"}
  ],
  password: [
    {min-length: 4},
    {max-length: 10},
    {pattern: <bunch of regex>}
  ],
  email: [
    {min-length: 4},
    {max-length: 10},
    {pattern: <bunch of regex>}
  ]
}`}</pre>

			<p>{dataVal}</p>
		</div>
	);
}

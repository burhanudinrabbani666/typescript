# Array types

```ts
let hobbies: string[] = ["Sports", "Cooking"];

hobbies.push(23); // Error because hobbies is string array type
```

```ts
let hobbies: string[] = ["Sports", "Cooking"];

let user: (string | number)[]; // Array of object with string value or number

user = [1, "bani"];
user = ["23", "Agus"];
user = [1, 14];
```

Next: [Generic types](./06-generic-types.md)

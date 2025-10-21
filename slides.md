---
theme: penguin
transition: slide-left
title: Memorix - Building Your Own Compiler in Rust
mdc: true
layout: intro
highlighter: shiki
---

# Memorix
## Building Your Own Compiler to Solve Real Problems
#### A Next-Generation In-Memory ORM Written in Rust


<div class="pt-12">
  <span @click="$slidev.nav.next" class="px-2 py-1 rounded cursor-pointer" hover="bg-white bg-opacity-10">
    Press Space to continue <carbon:arrow-right class="inline"/>
  </span>
</div>

---
layout: presenter
presenterImage: 'https://media.licdn.com/dms/image/v2/D4D03AQE0A34Un7o7xw/profile-displayphoto-shrink_800_800/profile-displayphoto-shrink_800_800/0/1674405022669?e=1762387200&v=beta&t=9JAq_zhoB0CciSs2VU3aPE4Vk5V8lzsZgogc3T-3DUo'
---

# Yuval Saraf

Electrical & Software Engineer

- **12 years of enginneering experience:** Engineer, Architect, Manager, alwasys hands-on
- Passionate about distributed systems & **developer tooling**
- **Rust** lover
- **GitHub:** [github.com/unimonkiez](https://github.com/unimonkiez)
- **LinkedIn:** [linkedin.com/in/yuval-saraf](https://www.linkedin.com/in/yuval-saraf/)

---
layout: intro
---

# SDL
## Code-First vs Schema-First

---
---

# What is SDL

- **Schema Definition Language** - Human-readable syntax for defining structures
- **Declarative** way to describe your data model or API contract
- **Language-agnostic** format that can generate code or documentation
- **Examples** - GraphQL, Protobuf, Prisma, OpenAPI, Swagger, Diesel

```protobuf
// protobuf example
message User {
  string id = 1;
  string name = 2;
  string email = 3;
}

service UserService {
  rpc GetUser(UserId) returns (User);
}
```
---
layout: two-cols
---

# Code-First Approach

##### Your code IS the schema

```rust
// Juniper GraphQL
#[derive(GraphQLObject)]
struct User {
    id: i32,
    name: String,
    email: Option<String>,
}
```

##### ✅ Benefits
- Fast iteration
- No context switching
- Full IDE support

##### ❌ Trade-offs
- Language lock-in
- Hard to share across services
- Migration complexity

::right::

# Schema-First Approach

##### Schema defines the code

```graphql
# schema.graphql
type User {
  id: Int!
  name: String!
  email: String
}
```

##### ✅ Benefits
- Multi-language support
- Clear contracts
- Better tooling opportunities
- Perfect for distributed systems

##### ❌ Trade-offs
- Extra compilation step
- DSL learning curve

---

# Why Schema-First for Distributed Systems?

<v-click>

### 🔄 Microservices Need Language Interoperability
Different services, different languages, same data structures

</v-click>

<v-after>

### 📜 Contract driven development
Faster and accurate development

### 🛡️ Type Safety Across Boundaries
Catch errors at compile time, not in production

### 📋 Write Once, Use Everywhere
Single schema → multiple language clients automatically

</v-after>

---
layout: intro
---

# The Problem
## Type Safety in Distributed In-Memory Systems

---
layout: text-image
media: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif'
---

# The Pain Point

Imagine this scenario across your microservices:

**TypeScript Service:**
```typescript
await redis.set('user:123', JSON.stringify({ 
  name: 'John', 
  age: 30 
}));
```

**Python Service:**
```python
user = json.loads(redis.get('user:123'))
print(user['name'])  # Hope this exists! 🤞
```

**Rust Service:**
```rust
let user: Value = serde_json::from_str(&data)?;
// What fields are in here? 🤷
```

---

# What Goes Wrong?

<v-click>

### ❌ No Type Safety Across Services
Runtime errors from type mismatches between languages

</v-click>

<v-after>

### ❌ Manual Serialization Hell
JSON.stringify and parse everywhere, error-prone

### ❌ Documentation Drift
Comments and wikis become outdated instantly

### ❌ Refactoring Nightmares
Change a field name? Hope you found all the services!

### ❌ Poor Developer Experience
No autocomplete, no compile-time checks

</v-after>

---

# The Gap in Modern Tooling

<v-click>

### ✅ Persistent Data Layer - **SOLVED**
Prisma, Diesel, SQLAlchemy, TypeORM

</v-click>

<v-after>

### ✅ API Contracts - **SOLVED**
GraphQL, OpenAPI/Swagger, gRPC

### ✅ Message Schemas - **SOLVED**
Protobuf, Avro, JSON Schema

### ❌ In-Memory Data Layer - **OVERLOOKED**
Redis, Kafka, RabbitMQ... no unified solution!

</v-after>

---
layout: center
class: text-center
---

# This is Where Memorix Comes In

<v-click>

## Schema-First In-Memory ORM Written in Rust

</v-click>

<v-after>

### Type safety for Redis, Kafka, and more
### Multi-language code generation
### Single source of truth

<div align="center">
  <img src="https://raw.githubusercontent.com/uvop/memorix/master/docs/static/doks.png" style="max-width: 30%;">
</div>

**[uvop.github.io/memorix](https://uvop.github.io/memorix/)**

</v-after>

---

# Memorix Architecture

##### 1. **Compiler** (Schema → Code Generation)
Rust-powered parser and code generator that reads `.memorix` files

##### 2. **Language Runtimes** (Execution Layer)
Lightweight runtime libraries for TypeScript, Python, and Rust

<v-click>

```mermaid
graph LR
    A[schema.memorix] --> B[Memorix Compiler]
    B --> C[TypeScript Client]
    B --> D[Python Client]
    B --> E[Rust Client]
    C --> F[Redis/Kafka]
    D --> F
    E --> F
```

</v-click>

---

# Memorix Features

<v-click>

### 🔒 Type-Safe Operations Across Languages
Compile-time guarantees instead of runtime surprises

</v-click>

<v-after>

### 🌐 Multi-Language Support
TypeScript, Python, Rust (more coming!)

### 🎯 Rich Type System
Primitives, collections, nested objects, arrays

### ⚡ Automatic Serialization
No more manual serialization and deserialization

### 💻 Developer-Friendly API
Intuitive, discoverable through IDE autocomplete

### 📦 Backend Agnostic
Works with Redis, Kafka, in-memory stores, and more

</v-after>

---
layout: text-window
---

# Memorix Schema

Define your entire in-memory architecture in one file

::window::

```
Config {
  engine: Redis("redis://localhost:6379/0")
  export: {
    files: [
      { language: typescript, path: "memorix.generated.ts" }
      { language: python, path: "memorix_generated.py" }
      { language: rust, path: "memorix_generated.rs" }
    ]
  }
}

Cache {
  user: {
    payload: {
      id: u32
      name: string
      email: string
      roles: [string]
    }
  }
  session: {
    payload: {
      token: string
      userId: u32
      expiresAt: string?
    }
  }
}

PubSub {
  userUpdated: {
    payload: {
      userId: u32
      timestamp: string
    }
  }
}
```

---
layout: text-window
---

# Generated Rust Client

Zero-cost abstractions with Rust's type system

::window::

```rust
use memorix_generated::*;

#[tokio::main]
async fn main() -> Result<(), Box<dyn std::error::Error>> {
    let memorix = Memorix::new().await?;
    
    // Type-safe structs generated from schema
    memorix.cache.user.set(&User {
        id: 123,
        name: "John Doe".to_string(),
        email: "[email protected]".to_string(),
        roles: vec!["admin".to_string(), "developer".to_string()],
    }).await?;
    
    // Strongly typed results
    let user: Option<User> = memorix.cache.user.get().await?;
    
    // Pub/Sub with type safety
    memorix.pubsub.user_updated.publish(&UserUpdated {
        user_id: 123,
        timestamp: "2025-10-20T12:00:00Z".to_string(),
    }).await?;
    
    Ok(())
}
```

---
layout: center
class: text-center
---

# Live Demo

### Building a Multi-Language Application

**TypeScript ↔ Rust ↔ Python**

All communicating through the same Memorix schema!

<div class="pt-8 text-sm opacity-70">
(Switching to VS Code...)
</div>

---
layout: intro
---

# Building the Compiler
## Why Rust?
## How It Works?

---
layout: two-cols
---

# Why Rust for a Compiler?

### ⚡ Performance
Fast compilation even for large schemas, tiny binary!

### 🎨 Powerful Macro System
Code generation made elegant with procedural macros

### 🛡️ Type System Guarantees
Way stronger and better type system



::right::

![alt text](/release.png)

### 📦 Rich Ecosystem
Libraries like `nom` make parsing a joy

### 🔧 Zero-Cost Abstractions
High-level code with low-level performance

---

# The Compiler Pipeline

```mermaid
graph LR
    A[Schema Text] -->|Parse & Validation| C[Abstract Syntax Tree]
    C -->|Transform| D[Intermediate Representation]
    D -->|Code Generation| E[TypeScript Code]
    D -->|Code Generation| F[Python Code]
    D -->|Code Generation| G[Rust Code]
```

<v-click>

### Key Stages:
1. **Parsing** - Text → Abstract Syntax Tree (AST)
3. **Transformation** - AST → Intermediate Representation (IR)
4. **Code Generation** - IR → Target language code

</v-click>

---

# Parsing with nom

<v-click>

### What is nom?
A parser combinator library - build complex parsers from simple building blocks

</v-click>

<v-after>

### Key Advantages
- **Composable:** Small parsers combine into larger ones
- **Type-Safe:** Leverages Rust's type system
- **Zero-Copy:** Efficient memory usage
- **Fast:** Outperforms many parser generators

</v-after>

<v-click>

```rust
use nom::IResult;

// A parser is just a function
fn my_parser(input: &str) -> IResult<&str, Output> {
    // Returns: (remaining_input, parsed_output)
}
```

</v-click>

---
layout: two-cols
---

# nom Basics

### Simple Tag Parsing

```rust
use nom::{
    bytes::complete::tag,
    IResult
};

fn parse_cache(input: &str) 
  -> IResult<&str, &str> {
    tag("Cache")(input)
}
```

```rust
// Usage
let result = parse_cache("Cache { }");
// Ok((" { }", "Cache"))
//     ^^^^^^^  ^^^^^^^
//     remaining parsed
```

::right::

<v-click>

### Combining Parsers

```rust
use nom::{
    branch::alt,
    bytes::complete::tag,
};

fn parse_type(input: &str) 
  -> IResult<&str, &str> {
    alt((
        tag("string"),
        tag("u32"),
        tag("bool"),
    ))(input)
}
```

Tries each parser until one succeeds!

</v-click>

---
layout: text-window
---

# Parsing Memorix - Identifiers & Types

Building blocks of the schema parser

::window::

```rust
use nom::{
    character::complete::{alpha1, alphanumeric1},
    combinator::recognize,
    multi::many0_count,
    sequence::pair,
    branch::alt,
    bytes::complete::tag,
    IResult,
};

// Parse identifiers: user, myField, cache123
fn identifier(input: &str) -> IResult<&str, &str> {
    recognize(pair(
        alpha1,                    // First char alphabetic
        many0_count(alphanumeric1) // Rest alphanumeric
    ))(input)
}

// Parse primitive types
fn primitive_type(input: &str) -> IResult<&str, PrimitiveType> {
    alt((
        tag("string").map(|_| PrimitiveType::String),
        tag("u32").map(|_| PrimitiveType::U32),
        tag("i32").map(|_| PrimitiveType::I32),
        tag("bool").map(|_| PrimitiveType::Bool),
        tag("f64").map(|_| PrimitiveType::F64),
    ))(input)
}
```

---
layout: text-window
reverse: true
---

# Parsing Nested Structures

Handling complex object definitions

::window::

```rust
use nom::{
    character::complete::{multispace0, space0},
    multi::separated_list0,
    sequence::{delimited, separated_pair},
};

// Parse a single field: name: type
fn object_field(input: &str) -> IResult<&str, Field> {
    let (input, name) = identifier(input)?;
    let (input, _) = delimited(space0, tag(":"), space0)(input)?;
    let (input, field_type) = parse_type(input)?;
    
    Ok((input, Field { name: name.to_string(), type_: field_type }))
}

// Parse object: { field1: type1  field2: type2 }
fn object_type(input: &str) -> IResult<&str, Vec<Field>> {
    delimited(
        tag("{"),
        separated_list0(multispace0, object_field),
        tag("}"),
    )(input)
}
```

---
layout: center
class: text-center
---

# Live Code Walkthrough

Exploring the actual Memorix compiler implementation

**[github.com/uvop/memorix](https://github.com/uvop/memorix)**

<div class="pt-8 text-sm opacity-70">
(Switching to VS Code...)
</div>

---
layout: center
class: text-center
---

# Why This Matters
## Beyond Memorix

---

# Building Your Own Language is Easier Than You Think

### Start Small, Iterate
- Is there something you would want to convert to an SDL?
- Query language for your domain
- Code generation for repetitive tasks

### The Rust Ecosystem Has Your Back
- Parsing: nom, pest, lalrpop
- Code generation: quote, syn
- Error reporting: miette, ariadne

### It's About Solving Real Problems
Memorix exists because the team needed it, and distributed in-memory systems needed it

---

# When Should You Build a Language/Compiler?


### ✅ You Have Repetitive, Error-Prone Patterns
Manual code is fragile and inconsistent

### ✅ You Need Cross-Language Consistency
Sharing contracts between services/teams

### ✅ Domain-Specific Abstractions Help
A specialized syntax is clearer than general-purpose code

### ✅ You Want to Improve Developer Experience
Autocomplete, type safety, documentation from schema

### ❌ Avoid Over-Engineering
Don't build a language when a library suffices

---

# What's Next for Memorix?

### 🌐 More Language Targets
Go, C#, Zig...

### 🔄 More Backend Engines
Kafka, RabbitMQ, ZeroMQ, Valkey, in-memory

### 🎨 Rust Macro Integration
`#[derive(Memorix("../schema.memorix"))]` for build time compilation

### ✨ Enhanced Developer Experience
- VS Code extension with syntax highlighting
- Better error messages with suggestions

### 🤝 Community Contributions Welcome!
The codebase is designed to be approachable

---
layout: text-window
---

# Getting Started with Memorix

Try it in under 5 minutes!

::window::

```bash
# Install the Memorix CLI
brew install memorix

# Create a schema file
cat > schema.memorix << 'EOF'
Config {
  engine: Redis(env(REDIS_URL))
  export: {
    files: [
      {
        language: rust
        path: "memorix_generated.rs"
      }
    ]
  }
}

Cache {
  counter: {
    payload: {
      value: u32
    }
  }
}
EOF

# Generate code
memorix codegen schema.memorix

# Use in your Rust project
# use memorix_generated::*;
```

---

# Resources & Community

### 📚 Documentation
**[uvop.github.io/memorix](https://uvop.github.io/memorix/)** - Comprehensive guides and examples

### 🐛 Issues & Feature Requests
Help shape the future of Memorix

### 🤝 Contributing
- Add language targets
- Improve parser
- Write documentation
- Share your use cases

---
layout: center
class: text-center
---

# Thank You!

<v-click>

## Questions?

</v-click>

<v-after>

### Let's build better tools together 🦀

**Memorix:** [uvop.github.io/memorix](https://uvop.github.io/memorix/)  
**GitHub:** [github.com/unimonkiez](https://github.com/unimonkiez)  
**LinkedIn:** [linkedin.com/in/yuval-saraf](https://www.linkedin.com/in/yuval-saraf/)

</v-after>

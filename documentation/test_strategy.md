# Test Strategy

## Part A – Approach

### Goal

The primary objective of automation is not to verify every UI screen, but to ensure that a user can successfully complete the registration process and that the expected business outcome is achieved — regardless of the current quiz structure or active A/B experiments.

Therefore, the automation is built around business invariants rather than around a fixed sequence of pages.

### Deterministic checks vs AI-assisted testing

#### What should be verified deterministically

The following aspects are stable business contracts and should be covered by deterministic automated tests:

- successful completion of the registration flow;
- successful creation of a user account;
- successful trial lesson booking;
- critical validation rules for required input fields (email, phone number, etc.);
- successful communication with backend APIs.

These checks should produce predictable results and be reliable enough to block deployments when they fail.

#### What can be delegated to AI

AI is a complementary tool rather than a replacement for deterministic regression tests.

Potential AI use cases include:

- exploratory navigation through newly introduced A/B variants;
- discovering previously unknown user flows;
- identifying dead ends or unexpected navigation loops;
- generating additional test scenarios and improving test coverage;
- analyzing existing automated coverage and suggesting missing scenarios.

Since AI-based execution is inherently non-deterministic, it should not be relied upon as the primary validation mechanism for a revenue-critical flow.

#### What should not be fixed in automation

We intentionally avoid verifying implementation details that are expected to change frequently, such as:

- the exact number of quiz steps;
- the order of pages;
- page texts and labels;
- the exact sequence of questions;
- specific A/B variant layouts.

These checks provide little business value while creating unnecessary maintenance overhead and unstable test results.

### Handling A/B variants without rewriting tests

Instead of modeling the quiz as a fixed sequence of Page Objects, we model it as a sequence of actions.

The implemented solution identifies the current quiz step using the URL and determines how to interact with it.

There are three generic step categories:

- option selection pages;
- simple "Continue" pages;
- form pages requiring structured input.

Only form pages require dedicated page objects because they need specific business data (email, phone number, child name, etc.).

All other pages are handled using generic logic that is independent of their position in the quiz.

As a result:

- changing the order of pages does not affect the test;
- adding or removing generic option pages does not require changes;
- introducing a new form page only requires implementing a single new handler without modifying the test flow.

The test validates the business outcome rather than the exact navigation path.

### CI/CD integration

Execution is organized into multiple layers.

#### Pull Requests

Run a deterministic smoke test that verifies the complete registration flow.

Purpose:

- detect broken registration immediately;
- provide fast feedback to developers;
- prevent critical regressions from reaching the main branch.

#### Scheduled execution

Run the same deterministic flow periodically (for example every hour or nightly) against the staging environment.

This helps detect:

- infrastructure issues;
- expired test data;
- environment-specific failures;
- regressions introduced outside the normal deployment pipeline.

#### AI exploratory execution

Optionally, AI-driven exploratory runs can be executed on a schedule or after significant A/B experiment changes.

These runs should provide additional information but should not block deployments.

### Risks and limitations

The proposed solution intentionally focuses on validating the business outcome rather than every possible UI variation.

Known limitations include:

- newly introduced form pages require implementing a new page handler;
- if the URL structure changes significantly, the page detection strategy must be updated;
- generic option selection assumes that any valid choice is acceptable and does not validate business-specific branching;
- AI-driven exploration cannot replace deterministic regression testing because of its non-deterministic nature.

Despite these limitations, this approach minimizes maintenance costs while remaining resilient to frequent UI changes and multiple concurrent A/B experiments.

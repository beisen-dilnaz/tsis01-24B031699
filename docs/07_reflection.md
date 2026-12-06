# 07 — Project reflection

This project turns a personal academic brief into a working multilingual portfolio. The main engineering challenge was not visual complexity but consistency: eight sections, three complete translations, persistent language behavior, accessible navigation and verifiable academic content all needed to agree.

The typed translation model was useful because every language follows the same structure. It makes omissions easier to detect during development and keeps language switching predictable. Local storage was sufficient for the small preference and avoided introducing accounts or a database into a static assignment.

The editorial design required restraint. Warm surfaces, serif typography and olive accents provide personality without depending on gradients or excessive animation. Semantic HTML and responsive constraints were treated as core requirements rather than final polish.

Testing also influenced the implementation. Automated checks cover the required DOM identifiers, language codes, persistence, navigation, privacy and exact project details. Browser checks are necessary as well because horizontal overflow, font loading, focus behavior and real link interaction cannot be established by component tests alone.

Integrating the supplied photographs required checking their actual visual content rather than relying on filenames. The bookstore photograph remains in its original upright orientation, and alternative text describes group scenes without guessing identities. Publishing permission for the photographer and recognizable people remains an important pre-release responsibility.

A future revision should complete that permission review, obtain a native-speaker review of Russian and Kazakh, and repeat verification on the published URL. This reflection describes the current implementation and should be reviewed and personalised by Dilnaz before academic submission.

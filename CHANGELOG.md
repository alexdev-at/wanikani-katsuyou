# Changelog

## [0.2.2](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.2.1...wanikani-katsuyou-v0.2.2) (2026-12-20)


### Bug Fixes

* **engine:** hardcode specific onaji edgecase and aisuru godan shift ([faf6682](https://github.com/alexdev-at/wanikani-katsuyou/commit/faf6682bcbfcdae3e5b3b6bb26e6ead856d5e226))

## [0.2.1](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.2.0...wanikani-katsuyou-v0.2.1) (2026-12-17)


### Bug Fixes

* **engine:** handle nai edjecase ([acc4b41](https://github.com/alexdev-at/wanikani-katsuyou/commit/acc4b41e18a7ab599df7b74c85ba590c5f87cd5c))
* **engine:** handle special characters properly ([08fa9ac](https://github.com/alexdev-at/wanikani-katsuyou/commit/08fa9ac9d713e8f0ae7590110401073810b2dd4b))

## [0.2.0](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.1.3...wanikani-katsuyou-v0.2.0) (2026-12-14)


### Features

* add optional wanikani open framework support with settings ([2f7da2b](https://github.com/alexdev-at/wanikani-katsuyou/commit/2f7da2bc8ef59e85fe87954d501f662decd6bb0a))
* **ui:** implement custom lesson injector that provides the tables during lessons ([ff7c7bf](https://github.com/alexdev-at/wanikani-katsuyou/commit/ff7c7bf1283a0070bf5dd7ba2341c0c5161e4417))


### Bug Fixes

* **ui:** adjust settings to properly allow the states "expanded, collapsed, hidden" ([93d3e73](https://github.com/alexdev-at/wanikani-katsuyou/commit/93d3e731a55fc2789a26f0fdc371725e787d6ab3))

## [0.1.3](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.1.2...wanikani-katsuyou-v0.1.3) (2026-12-13)


### Bug Fixes

* **ui:** ensure injected style on multi-navigation ([ce1238a](https://github.com/alexdev-at/wanikani-katsuyou/commit/ce1238aa58d2e1ee9042ce9842dc5582f2c23a38))

## [0.1.2](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.1.1...wanikani-katsuyou-v0.1.2) (2026-12-13)


### Bug Fixes

* **engine:** complete zuru support and add independent noun support ([68b779c](https://github.com/alexdev-at/wanikani-katsuyou/commit/68b779c3e9f5d703cecf03b6a75bb611aca394c1))
* **engine:** fix single kanji verbal noun potential form and honorofic desire edge cases ([fe96deb](https://github.com/alexdev-at/wanikani-katsuyou/commit/fe96deb0e40651b4dea94f43e726d8733c22b970))
* **engine:** uniformly return empty array for invalid inputs ([476d3f7](https://github.com/alexdev-at/wanikani-katsuyou/commit/476d3f76b93b194d11cb706197f34eebc1cf202d))

## [0.1.1](https://github.com/alexdev-at/wanikani-katsuyou/compare/wanikani-katsuyou-v0.1.0...wanikani-katsuyou-v0.1.1) (2026-12-13)


### Miscellaneous Chores

* release 0.1.1 ([e777ed4](https://github.com/alexdev-at/wanikani-katsuyou/commit/e777ed4dc55ca452b840fc85e910c058dbe73534))

## 0.1.0 (2026-12-13)


### Features

* **engine:** add irregular verb conjugator and tests ([31b1e2b](https://github.com/alexdev-at/wanikani-katsuyou/commit/31b1e2bafb5355b30e8bcd15e51418eb8689b392))
* **engine:** add prohibitive and negative te; add ichidan verbs ([9fe62f5](https://github.com/alexdev-at/wanikani-katsuyou/commit/9fe62f5749619683b86cd0cf5bb6c57292513d29))
* **engine:** implement godan verbs and add tests ([74d771c](https://github.com/alexdev-at/wanikani-katsuyou/commit/74d771c82a26422ac5d9c0b176a3c4d8765d1e88))
* **engine:** implement i adjectives ([1fdf24b](https://github.com/alexdev-at/wanikani-katsuyou/commit/1fdf24becaa28aedb39ac78ffff4e655be6b1e6b))
* **engine:** implement nouns and na and no adjectives ([aca90af](https://github.com/alexdev-at/wanikani-katsuyou/commit/aca90af76222f5cdf47c8563c62e933b20c35dcc))
* **ui:** add toggleable furigana ([bfbe125](https://github.com/alexdev-at/wanikani-katsuyou/commit/bfbe125e978ac768886e778db287a2839052d26a))
* **ui:** implement first rendering version ([2c63584](https://github.com/alexdev-at/wanikani-katsuyou/commit/2c63584d42862ed76557dba3aaa2b749a2de99ea))


### Bug Fixes

* correctly classify items (especially kuru, aru etc) ([51580aa](https://github.com/alexdev-at/wanikani-katsuyou/commit/51580aa3e94f0ec1716efe8d0c853314c50b454e))
* pin wk item info injector version ([bf705b2](https://github.com/alexdev-at/wanikani-katsuyou/commit/bf705b2c3ae004d25969a2d26b51ac6d6a367f71))


### Continuous Integration

* explicitly state 0.1.0 as initial version ([bcedee5](https://github.com/alexdev-at/wanikani-katsuyou/commit/bcedee5f9e41de9a0454a6673a1622ba314e12fc))

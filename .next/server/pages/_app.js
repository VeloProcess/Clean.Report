/*
 * ATTENTION: An "eval-source-map" devtool has been used.
 * This devtool is neither made for production nor for readable output files.
 * It uses "eval()" calls to create a separate source file with attached SourceMaps in the browser devtools.
 * If you are trying to read the output file, select a different devtool (https://webpack.js.org/configuration/devtool/)
 * or disable the default devtool with "devtool: false".
 * If you are looking for production-ready output files, see mode: "production" (https://webpack.js.org/configuration/mode/).
 */
(() => {
var exports = {};
exports.id = "pages/_app";
exports.ids = ["pages/_app"];
exports.modules = {

/***/ "./context/AuthContext.js":
/*!********************************!*\
  !*** ./context/AuthContext.js ***!
  \********************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   AuthProvider: () => (/* binding */ AuthProvider),\n/* harmony export */   useAuth: () => (/* binding */ useAuth)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! react */ \"react\");\n/* harmony import */ var react__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(react__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! next/router */ \"./node_modules/next/router.js\");\n/* harmony import */ var next_router__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(next_router__WEBPACK_IMPORTED_MODULE_2__);\n/* harmony import */ var _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../lib/supabaseClient */ \"./lib/supabaseClient.js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__]);\n_lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\n\nconst AuthContext = /*#__PURE__*/ (0,react__WEBPACK_IMPORTED_MODULE_1__.createContext)({});\nconst useAuth = ()=>{\n    const context = (0,react__WEBPACK_IMPORTED_MODULE_1__.useContext)(AuthContext);\n    if (!context) {\n        throw new Error(\"useAuth deve ser usado dentro de AuthProvider\");\n    }\n    return context;\n};\nconst AuthProvider = ({ children })=>{\n    const [user, setUser] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(null);\n    const [loading, setLoading] = (0,react__WEBPACK_IMPORTED_MODULE_1__.useState)(true);\n    const router = (0,next_router__WEBPACK_IMPORTED_MODULE_2__.useRouter)();\n    (0,react__WEBPACK_IMPORTED_MODULE_1__.useEffect)(()=>{\n        // Verifica se Supabase está configurado\n        const supabaseUrl = \"https://aazmzlwlvrsallyjrgtk.supabase.co\";\n        const supabaseKey = \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhem16bHdsdnJzYWxseWpyZ3RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxNjI5MTgsImV4cCI6MjA4MTczODkxOH0.4DLUZ9880JRhP_QvHWSB_eAjKPLEa3qGd8De6zDw2rw\";\n        if (!supabaseUrl || !supabaseKey || supabaseUrl.includes(\"placeholder\") || supabaseKey.includes(\"placeholder\")) {\n            console.warn(\"⚠️ Supabase n\\xe3o configurado. Autentica\\xe7\\xe3o desabilitada.\");\n            setLoading(false);\n            return;\n        }\n        // Verifica sessão atual\n        _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__.supabase.auth.getSession().then(({ data: { session } })=>{\n            setUser(session?.user ?? null);\n            setLoading(false);\n        }).catch((error)=>{\n            console.error(\"Erro ao verificar sess\\xe3o:\", error);\n            setLoading(false);\n        });\n        // Escuta mudanças de autenticação\n        const { data: { subscription } } = _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__.supabase.auth.onAuthStateChange((_event, session)=>{\n            setUser(session?.user ?? null);\n            setLoading(false);\n        });\n        return ()=>{\n            if (subscription) {\n                subscription.unsubscribe();\n            }\n        };\n    }, []);\n    /**\r\n   * Registra novo usuário\r\n   */ const signUp = async (email, password, name)=>{\n        const supabaseUrl = \"https://aazmzlwlvrsallyjrgtk.supabase.co\";\n        const supabaseKey = \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhem16bHdsdnJzYWxseWpyZ3RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxNjI5MTgsImV4cCI6MjA4MTczODkxOH0.4DLUZ9880JRhP_QvHWSB_eAjKPLEa3qGd8De6zDw2rw\";\n        if (!supabaseUrl || !supabaseKey || supabaseUrl.includes(\"placeholder\") || supabaseKey.includes(\"placeholder\")) {\n            return {\n                success: false,\n                error: \"Supabase n\\xe3o est\\xe1 configurado. Configure as vari\\xe1veis de ambiente em .env.local\"\n            };\n        }\n        try {\n            const { data, error } = await _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__.supabase.auth.signUp({\n                email,\n                password,\n                options: {\n                    data: {\n                        name: name\n                    }\n                }\n            });\n            if (error) throw error;\n            return {\n                success: true,\n                data\n            };\n        } catch (error) {\n            return {\n                success: false,\n                error: error.message\n            };\n        }\n    };\n    /**\r\n   * Faz login do usuário\r\n   */ const signIn = async (email, password)=>{\n        const supabaseUrl = \"https://aazmzlwlvrsallyjrgtk.supabase.co\";\n        const supabaseKey = \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhem16bHdsdnJzYWxseWpyZ3RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxNjI5MTgsImV4cCI6MjA4MTczODkxOH0.4DLUZ9880JRhP_QvHWSB_eAjKPLEa3qGd8De6zDw2rw\";\n        if (!supabaseUrl || !supabaseKey || supabaseUrl.includes(\"placeholder\") || supabaseKey.includes(\"placeholder\")) {\n            return {\n                success: false,\n                error: \"Supabase n\\xe3o est\\xe1 configurado. Configure as vari\\xe1veis de ambiente em .env.local\"\n            };\n        }\n        try {\n            const { data, error } = await _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__.supabase.auth.signInWithPassword({\n                email,\n                password\n            });\n            if (error) throw error;\n            return {\n                success: true,\n                data\n            };\n        } catch (error) {\n            return {\n                success: false,\n                error: error.message\n            };\n        }\n    };\n    /**\r\n   * Faz logout do usuário\r\n   */ const signOut = async ()=>{\n        try {\n            const { error } = await _lib_supabaseClient__WEBPACK_IMPORTED_MODULE_3__.supabase.auth.signOut();\n            if (error) throw error;\n            setUser(null);\n            router.push(\"/login\");\n            return {\n                success: true\n            };\n        } catch (error) {\n            return {\n                success: false,\n                error: error.message\n            };\n        }\n    };\n    const value = {\n        user,\n        loading,\n        signUp,\n        signIn,\n        signOut\n    };\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(AuthContext.Provider, {\n        value: value,\n        children: children\n    }, void 0, false, {\n        fileName: \"C:\\\\Users\\\\gabri\\\\Documents\\\\Dash.report\\\\front-end\\\\context\\\\AuthContext.js\",\n        lineNumber: 140,\n        columnNumber: 10\n    }, undefined);\n};\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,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SUFBSTtZQUNGLE1BQU0sRUFBRUgsSUFBSSxFQUFFRyxLQUFLLEVBQUUsR0FBRyxNQUFNM0IseURBQVFBLENBQUNxQixJQUFJLENBQUNtQixrQkFBa0IsQ0FBQztnQkFDN0RQO2dCQUNBQztZQUNGO1lBRUEsSUFBSVAsT0FBTyxNQUFNQTtZQUVqQixPQUFPO2dCQUFFUyxTQUFTO2dCQUFNWjtZQUFLO1FBQy9CLEVBQUUsT0FBT0csT0FBTztZQUNkLE9BQU87Z0JBQUVTLFNBQVM7Z0JBQU9ULE9BQU9BLE1BQU1XLE9BQU87WUFBQztRQUNoRDtJQUNGO0lBRUE7O0dBRUMsR0FDRCxNQUFNRyxVQUFVO1FBQ2QsSUFBSTtZQUNGLE1BQU0sRUFBRWQsS0FBSyxFQUFFLEdBQUcsTUFBTTNCLHlEQUFRQSxDQUFDcUIsSUFBSSxDQUFDb0IsT0FBTztZQUM3QyxJQUFJZCxPQUFPLE1BQU1BO1lBRWpCbkIsUUFBUTtZQUNSRyxPQUFPK0IsSUFBSSxDQUFDO1lBQ1osT0FBTztnQkFBRU4sU0FBUztZQUFLO1FBQ3pCLEVBQUUsT0FBT1QsT0FBTztZQUNkLE9BQU87Z0JBQUVTLFNBQVM7Z0JBQU9ULE9BQU9BLE1BQU1XLE9BQU87WUFBQztRQUNoRDtJQUNGO0lBRUEsTUFBTUssUUFBUTtRQUNacEM7UUFDQUU7UUFDQXVCO1FBQ0FPO1FBQ0FFO0lBQ0Y7SUFFQSxxQkFBTyw4REFBQ3hDLFlBQVkyQyxRQUFRO1FBQUNELE9BQU9BO2tCQUFRckM7Ozs7OztBQUM5QyxFQUFFIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZGFzaC1yZXBvcnQtZnJvbnRlbmQvLi9jb250ZXh0L0F1dGhDb250ZXh0LmpzPzEzOTgiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0IHsgY3JlYXRlQ29udGV4dCwgdXNlQ29udGV4dCwgdXNlRWZmZWN0LCB1c2VTdGF0ZSB9IGZyb20gJ3JlYWN0JztcclxuaW1wb3J0IHsgdXNlUm91dGVyIH0gZnJvbSAnbmV4dC9yb3V0ZXInO1xyXG5pbXBvcnQgeyBzdXBhYmFzZSB9IGZyb20gJy4uL2xpYi9zdXBhYmFzZUNsaWVudCc7XHJcblxyXG5jb25zdCBBdXRoQ29udGV4dCA9IGNyZWF0ZUNvbnRleHQoe30pO1xyXG5cclxuZXhwb3J0IGNvbnN0IHVzZUF1dGggPSAoKSA9PiB7XHJcbiAgY29uc3QgY29udGV4dCA9IHVzZUNvbnRleHQoQXV0aENvbnRleHQpO1xyXG4gIGlmICghY29udGV4dCkge1xyXG4gICAgdGhyb3cgbmV3IEVycm9yKCd1c2VBdXRoIGRldmUgc2VyIHVzYWRvIGRlbnRybyBkZSBBdXRoUHJvdmlkZXInKTtcclxuICB9XHJcbiAgcmV0dXJuIGNvbnRleHQ7XHJcbn07XHJcblxyXG5leHBvcnQgY29uc3QgQXV0aFByb3ZpZGVyID0gKHsgY2hpbGRyZW4gfSkgPT4ge1xyXG4gIGNvbnN0IFt1c2VyLCBzZXRVc2VyXSA9IHVzZVN0YXRlKG51bGwpO1xyXG4gIGNvbnN0IFtsb2FkaW5nLCBzZXRMb2FkaW5nXSA9IHVzZVN0YXRlKHRydWUpO1xyXG4gIGNvbnN0IHJvdXRlciA9IHVzZVJvdXRlcigpO1xyXG5cclxuICB1c2VFZmZlY3QoKCkgPT4ge1xyXG4gICAgLy8gVmVyaWZpY2Egc2UgU3VwYWJhc2UgZXN0w6EgY29uZmlndXJhZG9cclxuICAgIGNvbnN0IHN1cGFiYXNlVXJsID0gcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMO1xyXG4gICAgY29uc3Qgc3VwYWJhc2VLZXkgPSBwcm9jZXNzLmVudi5ORVhUX1BVQkxJQ19TVVBBQkFTRV9BTk9OX0tFWTtcclxuICAgIFxyXG4gICAgaWYgKCFzdXBhYmFzZVVybCB8fCAhc3VwYWJhc2VLZXkgfHwgc3VwYWJhc2VVcmwuaW5jbHVkZXMoJ3BsYWNlaG9sZGVyJykgfHwgc3VwYWJhc2VLZXkuaW5jbHVkZXMoJ3BsYWNlaG9sZGVyJykpIHtcclxuICAgICAgY29uc29sZS53YXJuKCfimqDvuI8gU3VwYWJhc2UgbsOjbyBjb25maWd1cmFkby4gQXV0ZW50aWNhw6fDo28gZGVzYWJpbGl0YWRhLicpO1xyXG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcclxuICAgICAgcmV0dXJuO1xyXG4gICAgfVxyXG5cclxuICAgIC8vIFZlcmlmaWNhIHNlc3PDo28gYXR1YWxcclxuICAgIHN1cGFiYXNlLmF1dGguZ2V0U2Vzc2lvbigpLnRoZW4oKHsgZGF0YTogeyBzZXNzaW9uIH0gfSkgPT4ge1xyXG4gICAgICBzZXRVc2VyKHNlc3Npb24/LnVzZXIgPz8gbnVsbCk7XHJcbiAgICAgIHNldExvYWRpbmcoZmFsc2UpO1xyXG4gICAgfSkuY2F0Y2goKGVycm9yKSA9PiB7XHJcbiAgICAgIGNvbnNvbGUuZXJyb3IoJ0Vycm8gYW8gdmVyaWZpY2FyIHNlc3PDo286JywgZXJyb3IpO1xyXG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcclxuICAgIH0pO1xyXG5cclxuICAgIC8vIEVzY3V0YSBtdWRhbsOnYXMgZGUgYXV0ZW50aWNhw6fDo29cclxuICAgIGNvbnN0IHtcclxuICAgICAgZGF0YTogeyBzdWJzY3JpcHRpb24gfSxcclxuICAgIH0gPSBzdXBhYmFzZS5hdXRoLm9uQXV0aFN0YXRlQ2hhbmdlKChfZXZlbnQsIHNlc3Npb24pID0+IHtcclxuICAgICAgc2V0VXNlcihzZXNzaW9uPy51c2VyID8/IG51bGwpO1xyXG4gICAgICBzZXRMb2FkaW5nKGZhbHNlKTtcclxuICAgIH0pO1xyXG5cclxuICAgIHJldHVybiAoKSA9PiB7XHJcbiAgICAgIGlmIChzdWJzY3JpcHRpb24pIHtcclxuICAgICAgICBzdWJzY3JpcHRpb24udW5zdWJzY3JpYmUoKTtcclxuICAgICAgfVxyXG4gICAgfTtcclxuICB9LCBbXSk7XHJcblxyXG4gIC8qKlxyXG4gICAqIFJlZ2lzdHJhIG5vdm8gdXN1w6FyaW9cclxuICAgKi9cclxuICBjb25zdCBzaWduVXAgPSBhc3luYyAoZW1haWwsIHBhc3N3b3JkLCBuYW1lKSA9PiB7XHJcbiAgICBjb25zdCBzdXBhYmFzZVVybCA9IHByb2Nlc3MuZW52Lk5FWFRfUFVCTElDX1NVUEFCQVNFX1VSTDtcclxuICAgIGNvbnN0IHN1cGFiYXNlS2V5ID0gcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfU1VQQUJBU0VfQU5PTl9LRVk7XHJcbiAgICBcclxuICAgIGlmICghc3VwYWJhc2VVcmwgfHwgIXN1cGFiYXNlS2V5IHx8IHN1cGFiYXNlVXJsLmluY2x1ZGVzKCdwbGFjZWhvbGRlcicpIHx8IHN1cGFiYXNlS2V5LmluY2x1ZGVzKCdwbGFjZWhvbGRlcicpKSB7XHJcbiAgICAgIHJldHVybiB7IFxyXG4gICAgICAgIHN1Y2Nlc3M6IGZhbHNlLCBcclxuICAgICAgICBlcnJvcjogJ1N1cGFiYXNlIG7Do28gZXN0w6EgY29uZmlndXJhZG8uIENvbmZpZ3VyZSBhcyB2YXJpw6F2ZWlzIGRlIGFtYmllbnRlIGVtIC5lbnYubG9jYWwnIFxyXG4gICAgICB9O1xyXG4gICAgfVxyXG5cclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHsgZGF0YSwgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmF1dGguc2lnblVwKHtcclxuICAgICAgICBlbWFpbCxcclxuICAgICAgICBwYXNzd29yZCxcclxuICAgICAgICBvcHRpb25zOiB7XHJcbiAgICAgICAgICBkYXRhOiB7XHJcbiAgICAgICAgICAgIG5hbWU6IG5hbWUsXHJcbiAgICAgICAgICB9LFxyXG4gICAgICAgIH0sXHJcbiAgICAgIH0pO1xyXG5cclxuICAgICAgaWYgKGVycm9yKSB0aHJvdyBlcnJvcjtcclxuXHJcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IHRydWUsIGRhdGEgfTtcclxuICAgIH0gY2F0Y2ggKGVycm9yKSB7XHJcbiAgICAgIHJldHVybiB7IHN1Y2Nlc3M6IGZhbHNlLCBlcnJvcjogZXJyb3IubWVzc2FnZSB9O1xyXG4gICAgfVxyXG4gIH07XHJcblxyXG4gIC8qKlxyXG4gICAqIEZheiBsb2dpbiBkbyB1c3XDoXJpb1xyXG4gICAqL1xyXG4gIGNvbnN0IHNpZ25JbiA9IGFzeW5jIChlbWFpbCwgcGFzc3dvcmQpID0+IHtcclxuICAgIGNvbnN0IHN1cGFiYXNlVXJsID0gcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMO1xyXG4gICAgY29uc3Qgc3VwYWJhc2VLZXkgPSBwcm9jZXNzLmVudi5ORVhUX1BVQkxJQ19TVVBBQkFTRV9BTk9OX0tFWTtcclxuICAgIFxyXG4gICAgaWYgKCFzdXBhYmFzZVVybCB8fCAhc3VwYWJhc2VLZXkgfHwgc3VwYWJhc2VVcmwuaW5jbHVkZXMoJ3BsYWNlaG9sZGVyJykgfHwgc3VwYWJhc2VLZXkuaW5jbHVkZXMoJ3BsYWNlaG9sZGVyJykpIHtcclxuICAgICAgcmV0dXJuIHsgXHJcbiAgICAgICAgc3VjY2VzczogZmFsc2UsIFxyXG4gICAgICAgIGVycm9yOiAnU3VwYWJhc2UgbsOjbyBlc3TDoSBjb25maWd1cmFkby4gQ29uZmlndXJlIGFzIHZhcmnDoXZlaXMgZGUgYW1iaWVudGUgZW0gLmVudi5sb2NhbCcgXHJcbiAgICAgIH07XHJcbiAgICB9XHJcblxyXG4gICAgdHJ5IHtcclxuICAgICAgY29uc3QgeyBkYXRhLCBlcnJvciB9ID0gYXdhaXQgc3VwYWJhc2UuYXV0aC5zaWduSW5XaXRoUGFzc3dvcmQoe1xyXG4gICAgICAgIGVtYWlsLFxyXG4gICAgICAgIHBhc3N3b3JkLFxyXG4gICAgICB9KTtcclxuXHJcbiAgICAgIGlmIChlcnJvcikgdGhyb3cgZXJyb3I7XHJcblxyXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlLCBkYXRhIH07XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfTtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICAvKipcclxuICAgKiBGYXogbG9nb3V0IGRvIHVzdcOhcmlvXHJcbiAgICovXHJcbiAgY29uc3Qgc2lnbk91dCA9IGFzeW5jICgpID0+IHtcclxuICAgIHRyeSB7XHJcbiAgICAgIGNvbnN0IHsgZXJyb3IgfSA9IGF3YWl0IHN1cGFiYXNlLmF1dGguc2lnbk91dCgpO1xyXG4gICAgICBpZiAoZXJyb3IpIHRocm93IGVycm9yO1xyXG4gICAgICBcclxuICAgICAgc2V0VXNlcihudWxsKTtcclxuICAgICAgcm91dGVyLnB1c2goJy9sb2dpbicpO1xyXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiB0cnVlIH07XHJcbiAgICB9IGNhdGNoIChlcnJvcikge1xyXG4gICAgICByZXR1cm4geyBzdWNjZXNzOiBmYWxzZSwgZXJyb3I6IGVycm9yLm1lc3NhZ2UgfTtcclxuICAgIH1cclxuICB9O1xyXG5cclxuICBjb25zdCB2YWx1ZSA9IHtcclxuICAgIHVzZXIsXHJcbiAgICBsb2FkaW5nLFxyXG4gICAgc2lnblVwLFxyXG4gICAgc2lnbkluLFxyXG4gICAgc2lnbk91dCxcclxuICB9O1xyXG5cclxuICByZXR1cm4gPEF1dGhDb250ZXh0LlByb3ZpZGVyIHZhbHVlPXt2YWx1ZX0+e2NoaWxkcmVufTwvQXV0aENvbnRleHQuUHJvdmlkZXI+O1xyXG59O1xyXG5cclxuIl0sIm5hbWVzIjpbImNyZWF0ZUNvbnRleHQiLCJ1c2VDb250ZXh0IiwidXNlRWZmZWN0IiwidXNlU3RhdGUiLCJ1c2VSb3V0ZXIiLCJzdXBhYmFzZSIsIkF1dGhDb250ZXh0IiwidXNlQXV0aCIsImNvbnRleHQiLCJFcnJvciIsIkF1dGhQcm92aWRlciIsImNoaWxkcmVuIiwidXNlciIsInNldFVzZXIiLCJsb2FkaW5nIiwic2V0TG9hZGluZyIsInJvdXRlciIsInN1cGFiYXNlVXJsIiwicHJvY2VzcyIsImVudiIsIk5FWFRfUFVCTElDX1NVUEFCQVNFX1VSTCIsInN1cGFiYXNlS2V5IiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfQU5PTl9LRVkiLCJpbmNsdWRlcyIsImNvbnNvbGUiLCJ3YXJuIiwiYXV0aCIsImdldFNlc3Npb24iLCJ0aGVuIiwiZGF0YSIsInNlc3Npb24iLCJjYXRjaCIsImVycm9yIiwic3Vic2NyaXB0aW9uIiwib25BdXRoU3RhdGVDaGFuZ2UiLCJfZXZlbnQiLCJ1bnN1YnNjcmliZSIsInNpZ25VcCIsImVtYWlsIiwicGFzc3dvcmQiLCJuYW1lIiwic3VjY2VzcyIsIm9wdGlvbnMiLCJtZXNzYWdlIiwic2lnbkluIiwic2lnbkluV2l0aFBhc3N3b3JkIiwic2lnbk91dCIsInB1c2giLCJ2YWx1ZSIsIlByb3ZpZGVyIl0sInNvdXJjZVJvb3QiOiIifQ==\n//# sourceURL=webpack-internal:///./context/AuthContext.js\n");

/***/ }),

/***/ "./lib/supabaseClient.js":
/*!*******************************!*\
  !*** ./lib/supabaseClient.js ***!
  \*******************************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   supabase: () => (/* binding */ supabase)\n/* harmony export */ });\n/* harmony import */ var _supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @supabase/supabase-js */ \"@supabase/supabase-js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__]);\n_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n/**\r\n * Cliente Supabase para o frontend\r\n * Usa variáveis de ambiente públicas (NEXT_PUBLIC_*)\r\n */ const supabaseUrl = \"https://aazmzlwlvrsallyjrgtk.supabase.co\";\nconst supabaseAnonKey = \"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFhem16bHdsdnJzYWxseWpyZ3RrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjYxNjI5MTgsImV4cCI6MjA4MTczODkxOH0.4DLUZ9880JRhP_QvHWSB_eAjKPLEa3qGd8De6zDw2rw\";\n// Validação das variáveis de ambiente\nif (!supabaseUrl || !supabaseAnonKey) {\n    console.warn(\"⚠️ Vari\\xe1veis do Supabase n\\xe3o configuradas.\");\n    console.warn(\"\\uD83D\\uDCDD Crie o arquivo front-end/.env.local com:\");\n    console.warn(\"   NEXT_PUBLIC_SUPABASE_URL=sua_url\");\n    console.warn(\"   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua_chave\");\n    console.warn(\"\\uD83D\\uDCD6 Veja CONFIGURAR_AUTENTICACAO.md para mais detalhes\");\n} else {\n    // Log de debug (apenas mostra primeiros e últimos caracteres da chave)\n    const maskedKey = supabaseAnonKey.length > 20 ? `${supabaseAnonKey.substring(0, 10)}...${supabaseAnonKey.substring(supabaseAnonKey.length - 10)}` : \"***\";\n    console.log(\"✅ Supabase configurado:\", {\n        url: supabaseUrl,\n        keyPreview: maskedKey,\n        keyLength: supabaseAnonKey.length\n    });\n}\n// Cria cliente apenas se as variáveis estiverem configuradas\n// Caso contrário, cria um cliente dummy que não quebra a aplicação\nconst supabase = supabaseUrl && supabaseAnonKey ? (0,_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__.createClient)(supabaseUrl, supabaseAnonKey, {\n    auth: {\n        persistSession: true,\n        autoRefreshToken: true,\n        detectSessionInUrl: true\n    }\n}) : (0,_supabase_supabase_js__WEBPACK_IMPORTED_MODULE_0__.createClient)(\"https://placeholder.supabase.co\", \"placeholder-key\", {\n    auth: {\n        persistSession: false,\n        autoRefreshToken: false,\n        detectSessionInUrl: false\n    }\n});\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9saWIvc3VwYWJhc2VDbGllbnQuanMiLCJtYXBwaW5ncyI6Ijs7Ozs7Ozs7QUFBcUQ7QUFFckQ7OztDQUdDLEdBQ0QsTUFBTUMsY0FBY0MsMENBQW9DO0FBQ3hELE1BQU1HLGtCQUFrQkgsa05BQXlDO0FBRWpFLHNDQUFzQztBQUN0QyxJQUFJLENBQUNELGVBQWUsQ0FBQ0ksaUJBQWlCO0lBQ3BDRSxRQUFRQyxJQUFJLENBQUM7SUFDYkQsUUFBUUMsSUFBSSxDQUFDO0lBQ2JELFFBQVFDLElBQUksQ0FBQztJQUNiRCxRQUFRQyxJQUFJLENBQUM7SUFDYkQsUUFBUUMsSUFBSSxDQUFDO0FBQ2YsT0FBTztJQUNMLHVFQUF1RTtJQUN2RSxNQUFNQyxZQUFZSixnQkFBZ0JLLE1BQU0sR0FBRyxLQUN2QyxDQUFDLEVBQUVMLGdCQUFnQk0sU0FBUyxDQUFDLEdBQUcsSUFBSSxHQUFHLEVBQUVOLGdCQUFnQk0sU0FBUyxDQUFDTixnQkFBZ0JLLE1BQU0sR0FBRyxJQUFJLENBQUMsR0FDakc7SUFDSkgsUUFBUUssR0FBRyxDQUFDLDJCQUEyQjtRQUNyQ0MsS0FBS1o7UUFDTGEsWUFBWUw7UUFDWk0sV0FBV1YsZ0JBQWdCSyxNQUFNO0lBQ25DO0FBQ0Y7QUFFQSw2REFBNkQ7QUFDN0QsbUVBQW1FO0FBQzVELE1BQU1NLFdBQVdmLGVBQWVJLGtCQUNuQ0wsbUVBQVlBLENBQUNDLGFBQWFJLGlCQUFpQjtJQUN6Q1ksTUFBTTtRQUNKQyxnQkFBZ0I7UUFDaEJDLGtCQUFrQjtRQUNsQkMsb0JBQW9CO0lBQ3RCO0FBQ0YsS0FDQXBCLG1FQUFZQSxDQUFDLG1DQUFtQyxtQkFBbUI7SUFDakVpQixNQUFNO1FBQ0pDLGdCQUFnQjtRQUNoQkMsa0JBQWtCO1FBQ2xCQyxvQkFBb0I7SUFDdEI7QUFDRixHQUFHIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZGFzaC1yZXBvcnQtZnJvbnRlbmQvLi9saWIvc3VwYWJhc2VDbGllbnQuanM/NWYwZCJdLCJzb3VyY2VzQ29udGVudCI6WyJpbXBvcnQgeyBjcmVhdGVDbGllbnQgfSBmcm9tICdAc3VwYWJhc2Uvc3VwYWJhc2UtanMnO1xyXG5cclxuLyoqXHJcbiAqIENsaWVudGUgU3VwYWJhc2UgcGFyYSBvIGZyb250ZW5kXHJcbiAqIFVzYSB2YXJpw6F2ZWlzIGRlIGFtYmllbnRlIHDDumJsaWNhcyAoTkVYVF9QVUJMSUNfKilcclxuICovXHJcbmNvbnN0IHN1cGFiYXNlVXJsID0gcHJvY2Vzcy5lbnYuTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMO1xyXG5jb25zdCBzdXBhYmFzZUFub25LZXkgPSBwcm9jZXNzLmVudi5ORVhUX1BVQkxJQ19TVVBBQkFTRV9BTk9OX0tFWTtcclxuXHJcbi8vIFZhbGlkYcOnw6NvIGRhcyB2YXJpw6F2ZWlzIGRlIGFtYmllbnRlXHJcbmlmICghc3VwYWJhc2VVcmwgfHwgIXN1cGFiYXNlQW5vbktleSkge1xyXG4gIGNvbnNvbGUud2Fybign4pqg77iPIFZhcmnDoXZlaXMgZG8gU3VwYWJhc2UgbsOjbyBjb25maWd1cmFkYXMuJyk7XHJcbiAgY29uc29sZS53YXJuKCfwn5OdIENyaWUgbyBhcnF1aXZvIGZyb250LWVuZC8uZW52LmxvY2FsIGNvbTonKTtcclxuICBjb25zb2xlLndhcm4oJyAgIE5FWFRfUFVCTElDX1NVUEFCQVNFX1VSTD1zdWFfdXJsJyk7XHJcbiAgY29uc29sZS53YXJuKCcgICBORVhUX1BVQkxJQ19TVVBBQkFTRV9BTk9OX0tFWT1zdWFfY2hhdmUnKTtcclxuICBjb25zb2xlLndhcm4oJ/Cfk5YgVmVqYSBDT05GSUdVUkFSX0FVVEVOVElDQUNBTy5tZCBwYXJhIG1haXMgZGV0YWxoZXMnKTtcclxufSBlbHNlIHtcclxuICAvLyBMb2cgZGUgZGVidWcgKGFwZW5hcyBtb3N0cmEgcHJpbWVpcm9zIGUgw7psdGltb3MgY2FyYWN0ZXJlcyBkYSBjaGF2ZSlcclxuICBjb25zdCBtYXNrZWRLZXkgPSBzdXBhYmFzZUFub25LZXkubGVuZ3RoID4gMjAgXHJcbiAgICA/IGAke3N1cGFiYXNlQW5vbktleS5zdWJzdHJpbmcoMCwgMTApfS4uLiR7c3VwYWJhc2VBbm9uS2V5LnN1YnN0cmluZyhzdXBhYmFzZUFub25LZXkubGVuZ3RoIC0gMTApfWBcclxuICAgIDogJyoqKic7XHJcbiAgY29uc29sZS5sb2coJ+KchSBTdXBhYmFzZSBjb25maWd1cmFkbzonLCB7XHJcbiAgICB1cmw6IHN1cGFiYXNlVXJsLFxyXG4gICAga2V5UHJldmlldzogbWFza2VkS2V5LFxyXG4gICAga2V5TGVuZ3RoOiBzdXBhYmFzZUFub25LZXkubGVuZ3RoXHJcbiAgfSk7XHJcbn1cclxuXHJcbi8vIENyaWEgY2xpZW50ZSBhcGVuYXMgc2UgYXMgdmFyacOhdmVpcyBlc3RpdmVyZW0gY29uZmlndXJhZGFzXHJcbi8vIENhc28gY29udHLDoXJpbywgY3JpYSB1bSBjbGllbnRlIGR1bW15IHF1ZSBuw6NvIHF1ZWJyYSBhIGFwbGljYcOnw6NvXHJcbmV4cG9ydCBjb25zdCBzdXBhYmFzZSA9IHN1cGFiYXNlVXJsICYmIHN1cGFiYXNlQW5vbktleVxyXG4gID8gY3JlYXRlQ2xpZW50KHN1cGFiYXNlVXJsLCBzdXBhYmFzZUFub25LZXksIHtcclxuICAgICAgYXV0aDoge1xyXG4gICAgICAgIHBlcnNpc3RTZXNzaW9uOiB0cnVlLFxyXG4gICAgICAgIGF1dG9SZWZyZXNoVG9rZW46IHRydWUsXHJcbiAgICAgICAgZGV0ZWN0U2Vzc2lvbkluVXJsOiB0cnVlXHJcbiAgICAgIH1cclxuICAgIH0pXHJcbiAgOiBjcmVhdGVDbGllbnQoJ2h0dHBzOi8vcGxhY2Vob2xkZXIuc3VwYWJhc2UuY28nLCAncGxhY2Vob2xkZXIta2V5Jywge1xyXG4gICAgICBhdXRoOiB7XHJcbiAgICAgICAgcGVyc2lzdFNlc3Npb246IGZhbHNlLFxyXG4gICAgICAgIGF1dG9SZWZyZXNoVG9rZW46IGZhbHNlLFxyXG4gICAgICAgIGRldGVjdFNlc3Npb25JblVybDogZmFsc2VcclxuICAgICAgfVxyXG4gICAgfSk7XHJcblxyXG4iXSwibmFtZXMiOlsiY3JlYXRlQ2xpZW50Iiwic3VwYWJhc2VVcmwiLCJwcm9jZXNzIiwiZW52IiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfVVJMIiwic3VwYWJhc2VBbm9uS2V5IiwiTkVYVF9QVUJMSUNfU1VQQUJBU0VfQU5PTl9LRVkiLCJjb25zb2xlIiwid2FybiIsIm1hc2tlZEtleSIsImxlbmd0aCIsInN1YnN0cmluZyIsImxvZyIsInVybCIsImtleVByZXZpZXciLCJrZXlMZW5ndGgiLCJzdXBhYmFzZSIsImF1dGgiLCJwZXJzaXN0U2Vzc2lvbiIsImF1dG9SZWZyZXNoVG9rZW4iLCJkZXRlY3RTZXNzaW9uSW5VcmwiXSwic291cmNlUm9vdCI6IiJ9\n//# sourceURL=webpack-internal:///./lib/supabaseClient.js\n");

/***/ }),

/***/ "./pages/_app.js":
/*!***********************!*\
  !*** ./pages/_app.js ***!
  \***********************/
/***/ ((module, __webpack_exports__, __webpack_require__) => {

"use strict";
eval("__webpack_require__.a(module, async (__webpack_handle_async_dependencies__, __webpack_async_result__) => { try {\n__webpack_require__.r(__webpack_exports__);\n/* harmony export */ __webpack_require__.d(__webpack_exports__, {\n/* harmony export */   \"default\": () => (/* binding */ App)\n/* harmony export */ });\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! react/jsx-dev-runtime */ \"react/jsx-dev-runtime\");\n/* harmony import */ var react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__);\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../styles/globals.css */ \"./styles/globals.css\");\n/* harmony import */ var _styles_globals_css__WEBPACK_IMPORTED_MODULE_1___default = /*#__PURE__*/__webpack_require__.n(_styles_globals_css__WEBPACK_IMPORTED_MODULE_1__);\n/* harmony import */ var _context_AuthContext__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../context/AuthContext */ \"./context/AuthContext.js\");\nvar __webpack_async_dependencies__ = __webpack_handle_async_dependencies__([_context_AuthContext__WEBPACK_IMPORTED_MODULE_2__]);\n_context_AuthContext__WEBPACK_IMPORTED_MODULE_2__ = (__webpack_async_dependencies__.then ? (await __webpack_async_dependencies__)() : __webpack_async_dependencies__)[0];\n\n\n\nfunction App({ Component, pageProps }) {\n    return /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(_context_AuthContext__WEBPACK_IMPORTED_MODULE_2__.AuthProvider, {\n        children: /*#__PURE__*/ (0,react_jsx_dev_runtime__WEBPACK_IMPORTED_MODULE_0__.jsxDEV)(Component, {\n            ...pageProps\n        }, void 0, false, {\n            fileName: \"C:\\\\Users\\\\gabri\\\\Documents\\\\Dash.report\\\\front-end\\\\pages\\\\_app.js\",\n            lineNumber: 7,\n            columnNumber: 7\n        }, this)\n    }, void 0, false, {\n        fileName: \"C:\\\\Users\\\\gabri\\\\Documents\\\\Dash.report\\\\front-end\\\\pages\\\\_app.js\",\n        lineNumber: 6,\n        columnNumber: 5\n    }, this);\n}\n\n__webpack_async_result__();\n} catch(e) { __webpack_async_result__(e); } });//# sourceURL=[module]\n//# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJmaWxlIjoiLi9wYWdlcy9fYXBwLmpzIiwibWFwcGluZ3MiOiI7Ozs7Ozs7Ozs7Ozs7QUFBOEI7QUFDdUI7QUFFdEMsU0FBU0MsSUFBSSxFQUFFQyxTQUFTLEVBQUVDLFNBQVMsRUFBRTtJQUNsRCxxQkFDRSw4REFBQ0gsOERBQVlBO2tCQUNYLDRFQUFDRTtZQUFXLEdBQUdDLFNBQVM7Ozs7Ozs7Ozs7O0FBRzlCIiwic291cmNlcyI6WyJ3ZWJwYWNrOi8vZGFzaC1yZXBvcnQtZnJvbnRlbmQvLi9wYWdlcy9fYXBwLmpzP2UwYWQiXSwic291cmNlc0NvbnRlbnQiOlsiaW1wb3J0ICcuLi9zdHlsZXMvZ2xvYmFscy5jc3MnXHJcbmltcG9ydCB7IEF1dGhQcm92aWRlciB9IGZyb20gJy4uL2NvbnRleHQvQXV0aENvbnRleHQnXHJcblxyXG5leHBvcnQgZGVmYXVsdCBmdW5jdGlvbiBBcHAoeyBDb21wb25lbnQsIHBhZ2VQcm9wcyB9KSB7XHJcbiAgcmV0dXJuIChcclxuICAgIDxBdXRoUHJvdmlkZXI+XHJcbiAgICAgIDxDb21wb25lbnQgey4uLnBhZ2VQcm9wc30gLz5cclxuICAgIDwvQXV0aFByb3ZpZGVyPlxyXG4gIClcclxufVxyXG5cclxuIl0sIm5hbWVzIjpbIkF1dGhQcm92aWRlciIsIkFwcCIsIkNvbXBvbmVudCIsInBhZ2VQcm9wcyJdLCJzb3VyY2VSb290IjoiIn0=\n//# sourceURL=webpack-internal:///./pages/_app.js\n");

/***/ }),

/***/ "./styles/globals.css":
/*!****************************!*\
  !*** ./styles/globals.css ***!
  \****************************/
/***/ (() => {



/***/ }),

/***/ "next/dist/compiled/next-server/pages.runtime.dev.js":
/*!**********************************************************************!*\
  !*** external "next/dist/compiled/next-server/pages.runtime.dev.js" ***!
  \**********************************************************************/
/***/ ((module) => {

"use strict";
module.exports = require("next/dist/compiled/next-server/pages.runtime.dev.js");

/***/ }),

/***/ "react":
/*!************************!*\
  !*** external "react" ***!
  \************************/
/***/ ((module) => {

"use strict";
module.exports = require("react");

/***/ }),

/***/ "react-dom":
/*!****************************!*\
  !*** external "react-dom" ***!
  \****************************/
/***/ ((module) => {

"use strict";
module.exports = require("react-dom");

/***/ }),

/***/ "react/jsx-dev-runtime":
/*!****************************************!*\
  !*** external "react/jsx-dev-runtime" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-dev-runtime");

/***/ }),

/***/ "react/jsx-runtime":
/*!************************************!*\
  !*** external "react/jsx-runtime" ***!
  \************************************/
/***/ ((module) => {

"use strict";
module.exports = require("react/jsx-runtime");

/***/ }),

/***/ "fs":
/*!*********************!*\
  !*** external "fs" ***!
  \*********************/
/***/ ((module) => {

"use strict";
module.exports = require("fs");

/***/ }),

/***/ "stream":
/*!*************************!*\
  !*** external "stream" ***!
  \*************************/
/***/ ((module) => {

"use strict";
module.exports = require("stream");

/***/ }),

/***/ "zlib":
/*!***********************!*\
  !*** external "zlib" ***!
  \***********************/
/***/ ((module) => {

"use strict";
module.exports = require("zlib");

/***/ }),

/***/ "@supabase/supabase-js":
/*!****************************************!*\
  !*** external "@supabase/supabase-js" ***!
  \****************************************/
/***/ ((module) => {

"use strict";
module.exports = import("@supabase/supabase-js");;

/***/ })

};
;

// load runtime
var __webpack_require__ = require("../webpack-runtime.js");
__webpack_require__.C(exports);
var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
var __webpack_exports__ = __webpack_require__.X(0, ["vendor-chunks/next","vendor-chunks/@swc"], () => (__webpack_exec__("./pages/_app.js")));
module.exports = __webpack_exports__;

})();
package fourslash_test

import (
	"testing"

	"github.com/microsoft/TypeScript/tsc/internal/core"
	"github.com/microsoft/TypeScript/tsc/internal/fourslash"
	. "github.com/microsoft/TypeScript/tsc/internal/fourslash/tests/util"
	"github.com/microsoft/TypeScript/tsc/internal/ls/lsutil"
	"github.com/microsoft/TypeScript/tsc/internal/testutil"
)

const inlineDestructuringTypesContent = `interface /*optionsDecl*/Options { /*timeoutDecl*/timeout?: number }
type /*idDecl*/Id = string;
function connect({
    /*host*/host:: /*hostType*/Id,
    /*user*/user: /*username*/username: /*userType*/Id,
    /*password*/password:?: string,
    /*cb*/cb:: (/*cbParam*/o: { /*x*/x: /*xType*/Id }) => void,
    .../*rest*/rest: /*restType*/Options
}, [/*first*/first: /*firstType*/Id, .../*others*/others: /*othersType*/Id[]]) {
    return [/*hostUse*/host, /*usernameUse*/username, password, cb, rest./*timeoutUse*/timeout, first, others];
}
connect({ /*hostArg*/host: "", /*userArg*/user: "", cb: ({ /*xArg*/x }) => {} }, [""]);`

func TestInlineDestructuringTypesHover(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, inlineDestructuringTypesContent)
	defer done()
	f.VerifyBaselineHover(t)
}

func TestInlineDestructuringTypesHoverDocumentation(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `function greet({
    /** The user's name. */
    /*name*/name:: string,
    /** @deprecated Use name. */
    /*legacy*/legacy:?: string,
    /** Where the user lives. */
    address: { city:: string },
}) {
    return [/*nameUse*/name, legacy, city];
}
greet({ /*nameArg*/name: "", /*legacyArg*/legacy: "", /*addressArg*/address: { city: "" } });`
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, content)
	defer done()
	f.VerifyBaselineHover(t)
}

func TestInlineDestructuringTypesGoToDefinition(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, inlineDestructuringTypesContent)
	defer done()
	f.VerifyBaselineGoToDefinition(t, false /*includeOriginalSelectionRange*/, "hostType", "userType", "xType", "restType", "firstType", "othersType", "hostArg", "userArg", "xArg", "timeoutUse")
}

func TestInlineDestructuringTypesFindAllReferences(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, inlineDestructuringTypesContent)
	defer done()
	f.VerifyBaselineFindAllReferences(t, "idDecl", "optionsDecl", "xType", "host", "user", "username", "x", "hostArg", "userArg")
}

func TestInlineDestructuringTypesRename(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, inlineDestructuringTypesContent)
	defer done()
	f.VerifyBaselineRename(t, nil /*preferences*/, "idDecl", "xType", "host", "user", "username", "x", "hostArg", "userArg")
}

func TestInlineDestructuringTypesFormatting(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `/*1*/function f({ a  ::  string,b:c:number,d  :?:  boolean,e : g ?:string,...rest  :  R }) { }
/*2*/function g([a:string,b ?: number,...xs:number[]]) { }`
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, content)
	defer done()
	f.FormatDocument(t, "")
	f.GoToMarker(t, "1")
	f.VerifyCurrentLineContent(t, `function f({ a:: string, b: c: number, d:?: boolean, e: g?: string, ...rest: R }) { }`)
	f.GoToMarker(t, "2")
	f.VerifyCurrentLineContent(t, `function g([a: string, b?: number, ...xs: number[]]) { }`)
}

func TestInlineDestructuringTypesCompletions(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `interface Options { timeout?: number }
const value = 1;
function f({ a:: /*1*/, b: c: /*2*/, ...rest: /*3*/ }, [d: /*4*/]) { }`
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, content)
	defer done()
	for _, marker := range []string{"1", "2", "3", "4"} {
		f.VerifyCompletions(t, marker, &fourslash.CompletionsExpectedList{
			ItemDefaults: &fourslash.CompletionsExpectedItemDefaults{
				CommitCharacters: &DefaultCommitCharacters,
			},
			Items: &fourslash.CompletionsExpectedItems{
				Includes: []fourslash.CompletionsExpectedItem{"Options"},
				Excludes: []string{"value"},
			},
		})
	}
}

func TestInlineDestructuringTypesInlayHints(t *testing.T) {
	t.Parallel()
	defer testutil.RecoverAndFail(t, "Panic on fourslash test")
	const content = `declare function call(cb: (o: { a: string; b: number }) => void): void;
call(({ a:: string, b }) => {});
call(({ a, b }) => {});
const f = ({ a:: string, b:: number }) => a;`
	f, done := fourslash.NewFourslash(t, nil /*capabilities*/, content)
	defer done()
	f.VerifyBaselineInlayHints(t, nil /*span*/, &lsutil.UserPreferences{IncludeInlayFunctionParameterTypeHints: core.TSTrue})
}

#![deny(clippy::all)]

use napi_derive::napi;
use oxc_allocator::Allocator;
use oxc_parser::Parser;
use oxc_span::SourceType;

#[napi]
pub fn fast_extract(code: String) -> Vec<String> {
    let allocator = Allocator::default();
    let source_type = SourceType::default().with_module(true).with_typescript(true);
    
    // The Parser is the public entry point
    let ret = Parser::new(&allocator, &code, source_type).parse();
    
    let mut deps = Vec::new();

    // In 0.48.0, module_record is a field on ParserReturn
    // requested_modules is a HashMap of the dependency strings
    for (module_request, _spans) in &ret.module_record.requested_modules {
        deps.push(module_request.to_string());
    }

    deps
}
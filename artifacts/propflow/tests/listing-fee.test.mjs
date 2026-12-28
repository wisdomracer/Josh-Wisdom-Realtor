import { test } from "node:test";
import assert from "node:assert/strict";
import { compareListingFees } from "../src/lib/listing-fee.ts";
test("million-dollar home",()=>assert.deepEqual(compareListingFees(1000000,3),{proposed:10000,comparison:30000,difference:20000}));
test("minimum and no misleading savings",()=>assert.deepEqual(compareListingFees(200000,1),{proposed:3000,comparison:2000,difference:-1000}));
test("equal listing fees",()=>assert.equal(compareListingFees(300000,1)?.difference,0));
test("invalid data",()=>{for(const [p,r] of [[0,3],[-1,3],[NaN,3],[100000,-1],[100000,101],[100000,NaN]])assert.equal(compareListingFees(p,r),null)});
test("fractional percentage",()=>assert.deepEqual(compareListingFees(750000,2.5),{proposed:7500,comparison:18750,difference:11250}));

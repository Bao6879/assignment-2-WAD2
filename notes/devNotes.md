# Dev Notes

_Written by me, mostly a more detailed changelog, pretty informal. It's an experimental feature for one of my upcoming projects._

### 15/12/2026

Started. Designing the structure and feel, based on the labs and a past assignment.

### 16/12/2026

It's midnight rn, but the plan is done, and I have a proper build roadmap. Claude helped make the demos, though I suspect the final product wouldn't look that good. Coding starts tmr. First, removing the tasky stuff.

Either way, it should be bigger than A1, simply cuz I don't have the internships to be looking for rn.

The rubric evidence probably will be done at the end since lines will change and switch around.

Also put the data in and updated readme with steps to restore it. Lowk might clean it up, since it's padded with output of aggregates.

Doing the models. And the index alongside them. It's pretty nonsensical to have required on everything, but it's to stop Postman from messing the structure up. It's a lot harder than I thought. Especially the validation. Thankfully the lab data has the stuff required for the normal part, but validating users to let them update stuff would be a nightmare, I can tell.

Just realized the index.js would be the same everywhere rn anyway. Leaving it. Also, comments would be a separate collection later.

Timestamps inside the objects are based on the universe's big bang, while the last updated runs with real world time. The universes' creation date count from the Creation, which is essentially the big bang of the Gods' universe.

I wanted to disable the ids for sub-documents and the stuff in arrays, but turning them off is a pain (making sub-schemas). I'll just leave them.

**Onto API stuff:** code conventions: 200 is ok, 201 is created, 400 is bad input, 401 is not logged in, 403 is logged in but not high enough rank (will come in later), 404 is not found, 500 is server error. There might be more later.

Queries are limited because the users canonically (Gods) don't really care about the smaller stuff like galaxies and star systems. Only the stuff that have its own page.

For filters that apply in a hiearchical manner, if more than one is selected, the stricter one takes priority. The routers aren't hard. Just tedious.

The missing civilizations and so on would just appear in the unfiltered list and no filtered lists. Aggregates come back. Thank god I wrote a whole bunch of them for the NoSQL assignment.

The pair programming is a bit weird. It works, and it's faster than solo, but 1: I need to manually write the code that literally no one would write anyway. It's just copy pasting and changing the names. And 2: Claude likes to conserve tokens or something. Explanations take a long time.

But phase 2 is done. Onto 3.

### 17/12/2026

Phase 3. Adding the fields that were missing.

You CAN'T leak the hash because random people would run offline attacks on them. Great, they're definitely gonna try to crack my website. That's why select: false is there. It also messes up a whole lot of stuff, but I have to cope with it.

Asked Claude to generate the passwords. They look really bad, so I'm writing them myself.

Wrong username or password return the same message. It's very annoying as a user, but now it makes sense as a dev.

Getting used to the work now, it's a lot less frustrating. Probably cuz I understand what's going on most of the time now. Phase 3 done, onto phase 4.

There's a subtle edge case if you rename a cluster to a name that already exists, and request deletion of the old name. It would delete the new one as well. It's a hassle to fix, so I'm not gonna bother.

Events and civilizations are read only, on purpose (cuz writing more routes will drive me insane).

Quite a few statuses possible for universes, and each locked to the same 6 physical constants. For simplicity in the design later.

In galaxy, if you set the universe to something that doesn't exist, the cluster check returns true so that there's just 1 error message being the missing universe.

Deletions are cascading, so 1 universe deletes every galaxy and stuff in it. Also finally deleted the task, I was keeping it for reference.

There won't be a Postman file, because every call will have its thing in the app, so it's not worth it. You can see the thing live in the browser anyway, it's just a hassle to write more queries.

Onto phase 5. Claude's example code loves to compact everything so that everything runs on 1 line. I'm un-complicating it to make it more readable. I also wanted the watchlist to be called /watchlist, but /list is what's stated in the specs. So.

Claude estimated 2-3h, I was done in about 50 ish. Maybe the simplification is the way to go. Or I'm getting used to it.

Onto phase 6. Claude estimated 2.5-3.5h, I might do half today and half tomorrow. I'm watching Doomsday tmr (heard it's not good, but eh) and will go out for a couple shots afterwards. So probably getting things done today would be better. Phase 6 is the comment bit of the API. Yes, 7 straight API phases. No, it's not fun.

You can't delete or edit comments. Mainly so that there's less hassle on the dev side, in practice you probably need to allow for deleting comments, at least, so you can moderate them. But I'll write the comments anyway, so it doesn't matter too much. Similarly, the max depth of comment is 1 in the UI, even though logically the chain is longer, it'd be weird on the UI.

Idk how I didn't notice the folder was called gods instead of god until now. Small change, cuz I caught it. Still.

Done phase 6. 1h25 minutes. Blazing. Eh, simple, that's probably why. Onto 7?

Nah, tmr. It's the actual front end. Only took 7 phases of straight API.

### 20/12/2026

Yeah skipped a few days. But I'm back. Let's hope for no more long breaks like that.

Tokens are stored in the local storage. The page is a constant dark theme because it's easier on the eyes, and the universe background is also semi-dark themed. Everyone can navigate around, but only users can comment or do CRUD.

Very nice that Claude was able to whip up demos, which is how I have a concrete vision for what it would look like in a day. Otherwise, I'd still probably be tweaking it right now. Went through 8 iterations of demos.

Turns out there's still a couple of tasky stuff around. I'm keeping them around for reference.

Key convention: ['universes', filters] for a list, and ['universes', id] for one record. ['me'] for the logged in god.

Phase 7 done. There's now a login, log out,... that works.

Phase 8. Gotta make up for lost time somehow. Expected 7-10h for the full version. I'll try to do half today.

Yeah, I was NOT about to handwrite CSS. If it's not allowed, I'll revert it. Fingers crossed.

### 21/12/2026:

It's 1 AM, and I'm still doing phase 8. Claude is NOT cooperating. It keeps speaking in riddles, which makes debugging and coding a lot harder. I've asked it to not to that, and I'll see if that actually works. Either way, got the site and filter stuff in the site header.

It's 2 AM, and I've decided to pause for a bit. I might do the rest of phase 8 tmr. Btw, phase 7 estimated 4-6h, and it took 3h18. Pretty close. Phase 8 right now is already about 3h37, so that's not looking great. NOT looking forward to coding phase 12, though I am looking forward to see how it turns out.

### 23/12/2026:

Another break. Great. No comment.

Trying to lock in.

Thankfully the galaxy page is mostly just copying things over.

OH MY GOD THERE'S STILL 3 MORE PAGES LEFT WHY DID I MAKE SO MANY PAGES

Very sleepy. But I kinda had a long break after the 4h continuous work, so now I need to make up for lost time. Phase 8 is LITERALLY every single page. And then 9 will be all the forms and stuff. Not looking forward to that.

Less sleepy. It's 1AM. Events was fast because it was just civilization copied over and changed some stuff. Two more steps in phase 8.

Still not too sleepy, but more tired. I think phase 8 alone has taken up about 10h. I'll finish the god stuff and cleanup tmr.

### 24/12/2026:

I had to style up a demo with the pantheon real quick before I started. But it's done, albeit a simple version. Might go fix it in phase 14.

The god page is really simple looking. Mainly cuz I didn't want to make more CSS.

PHASE 8 DONE. It's 4 PM. About 11.5 hours. Phase 9 time.

Forms. It's the C in CRUD.

Tiny break. Even though I haven't done much yet. I just don't feel like it. Let me try to rewire my brain into doing it, and I'll see if I can do phase 9 today.

### 25/12/2026:

Didn't happen.

Did the universe forms tho. Just copying them over now. This way of working is really exhausting. And boring. I'll scale down some of the later phases.

Added forms for creating, deleting, and editing universes, galaxies, star systems, and celestial objects. Did the rest, essentially. Less tired, and it took about 4h11m, against the 11h estimate.

### 26/12/2026:

It's 12, so it's 26th, theoretically. Forgot to say merry christmas btw. Probably will have a happy new year in here as well.

In the flow state.

Did the rest. Did phase 10, essentially. 1h51m vs 5h estimate. Phase 10 was just the watchlist stuff and the account page. Simple enough.

It's a small phase, phase 11. Phase 12 (internally) was moved into phase 14, so the next phase 12 externally is actually phase 13 internally.

Just comments and stuff, after all. I'll get Claude to generate some stuff so it looks like there's stuff in it, at least.

Did it. The ability to comment, likes, dislikes,... Bro tic-tacs are so good as a temporary snack, this is really allowing me to keep going. Took about 2h against a 4h estimate.

Phase 12. Essentially clean up and polish. 13 is the same, but bigger.

Fixed a duplicate query bug in utils of the API side, and also fixing stuff lint pointed out. Also finally updated the html lol.

The weird looking numbers and chip in universe page is finally fixed.

Cleaned up flickering, added a proper loading page. Nice styling for not found and error should come soon. Very nice that Claude made me code in the integrity-supported way that it did, since now it's mostly just all done and small fixes.

Added keys to everything. I guess bro. Also sorting options for events and civilizations.

Optimized things a bit, to get the color quicker.

The CSS is Claude made, as stated. Because I wouldn't enjoy figuring out the ambient lighting stuff for hours straight.

### 27/12/2026:

Changed some text around so that it looks nicer. To lose the formality, mostly.

And an easter egg. :).

Also noticed the GPU on my laptop struggling to handle the page. It was the background. Claude told me what to change in the CSS a bit, and it's all good now. But it was drawing 100 separate gradients 240 times a second.

Yeah honestly I just don't have the motivation to sit and figure out how to make the simulations look good. I'll put some blobs there and call it a day.

The math side (formulas to get the values) were provided by Claude, I tweaked them a bit.

All the comments are Claude written, I only nudged it a bit to tell it roughly what to write. It makes the page look more lively.

### 28/12/2026:

Planned on a nap, and I woke up at 11 AM. But it's fine, since the rest is simple enough. Did the simulations, now just hooking it into the auth page, then paperwork.

It's done. Phase 13 done. Just the paperwork now. Took about 2h, mostly cuz I drastically simplified the simulation.

I was planning on playing games, but I got beaten too hard, so now I'm doing the paperwork today.

Did it. Long journey. Phase 8 was hell. But I know a lot more about how I'll structure my own paired programming approach now.

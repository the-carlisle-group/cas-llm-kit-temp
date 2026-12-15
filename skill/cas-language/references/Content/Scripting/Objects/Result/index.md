
# Result

Provides information about the success or failure of running a method.

The ErrorCode property is a Numeric object with a 0 if the method executed successfully, or some positive integer that indicates failure, or various actions that the method may have taken.

The ErrorMessage property is a CharString object with an explanatory message about the Code property.

The Data property depends on the particular method that creates the Result object, and may contain additional useful information.

The Code property (Deprecated) is generally 0 if the method executed successfully, or some positive integer that indicates failure, or various actions that the method may have taken.

The Message (Deprecated) property is always a simple text vector with an explanatory message about the Code property.

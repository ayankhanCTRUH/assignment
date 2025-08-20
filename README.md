# MongoDB/Node.js Debug Assignment
**Time Limit: 60 minutes**

## Scenario: Critical E-commerce API Issues

Your team's e-commerce API is experiencing multiple critical issues that are affecting production. Users are complaining about slow responses, data corruption, and system crashes. You need to identify and fix these issues immediately.

## Existing Broken Code

The following code is currently deployed and causing issues. Your job is to identify and fix ALL the problems:

### Current Issues Reported:
1. **Server crashes** when creating products with invalid data
2. **Duplicate orders** appearing in the database
3. **Extremely slow** product search queries
4. **Memory leaks** causing server to run out of memory
5. **Inconsistent data** - some orders show wrong total amounts
6. **Authentication bypass** - users accessing other users' data
7. **Database connection issues** during high traffic

## Your Tasks (60 minutes)

### 1. Fix Server Stability Issues (15 minutes)
- Prevent server crashes from invalid input
- Fix memory leaks
- Implement proper error handling

### 2. Fix Database Issues (20 minutes)
- Resolve duplicate order creation
- Fix slow queries
- Optimize database operations
- Fix data consistency problems

### 3. Fix Security Issues (15 minutes)
- Fix authentication bypass vulnerabilities
- Implement proper data validation
- Secure user data access

### 4. Performance Optimization (10 minutes)
- Optimize database queries
- Add proper indexing
- Implement connection pooling

## Success Criteria
- All server crashes eliminated
- No duplicate data creation
- Query performance under 100ms
- All security vulnerabilities fixed
- Memory usage stable under load

---

**Note**: The broken code will be provided separately. Your job is to identify ALL issues and implement fixes with proper explanations.